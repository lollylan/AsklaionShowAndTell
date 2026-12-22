# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = [
#   "fastapi>=0.110",
#   "uvicorn>=0.29",
#   "python-multipart>=0.0.9",
#   "numpy>=1.26",
#   "mlx-whisper>=0.4; sys_platform == 'darwin' and platform_machine == 'arm64'",
#   "faster-whisper>=1.1; sys_platform != 'darwin' or platform_machine != 'arm64'",
# ]
# ///
"""Spracherkennung für Dolmetscher und Transkriptionsassistent.

Ein kleiner Dienst, der Whisper lädt und Sprachschnipsel in Text verwandelt – einmal für
alle, die im Haus mithören: den Dolmetscher (server/sprache.mjs), den
Transkriptionsassistenten (server/transkription.mjs) und jeden weiteren Dienst der Praxis,
der dieselbe Schnittstelle anspricht. So liegt das Modell nur einmal im Speicher. Start:

    uv run sprachdienst/erkennung.py

uv besorgt Python und alle Pakete selbst. Beim ersten Start wird das Modell geladen
(large-v3-turbo, rund 1,6 GB). Auf einem Mac mit Apple-Chip rechnet MLX auf dem Grafikchip,
auf allen anderen Rechnern faster-whisper (mit NVIDIA-Karte auf der Karte, sonst im Prozessor).

Die Schnittstelle ist die übliche von OpenAI (POST /v1/audio/transcriptions), damit sich
stattdessen jeder andere Whisper-Server eintragen lässt. Zwei Erweiterungen gibt es: Das Feld
`languages` (z. B. "de,fr") beschränkt die Spracherkennung auf diese Sprachen; daran erkennt
der Dolmetscher, ob Arzt oder Patient gesprochen hat. Und `segmente=1` liefert zusätzlich die
ungefilterten Abschnitte mit ihren Sicherheitswerten, `woerter=1` dazu jedes Wort mit seiner
Wahrscheinlichkeit; damit kann ein Aufrufer erfundene Floskeln selbst aussortieren.

Es wird nichts gespeichert und nichts protokolliert: Ton rein, Text raus.

Einstellungen über Umgebungsvariablen:
    ERKENNUNG_PORT     Port (Standard 8178)
    ERKENNUNG_HOST     127.0.0.1 (Standard) oder 0.0.0.0, wenn der Aufklärungsserver
                       auf einem anderen Rechner läuft
    ERKENNUNG_MODELL   Modellname; Standard je nach Rechner (siehe unten)
"""

from __future__ import annotations

import io
import math
import os
import platform
import sys
import threading
import wave

import numpy as np
import uvicorn
from fastapi import FastAPI, File, Form, HTTPException, UploadFile

ABTASTRATE = 16000
AUF_MAC = sys.platform == "darwin" and platform.machine() == "arm64"
MODELL = os.environ.get("ERKENNUNG_MODELL") or (
    "mlx-community/whisper-large-v3-turbo" if AUF_MAC else "large-v3-turbo"
)

# Ein Gespräch nach dem anderen: Das Modell rechnet nicht parallel.
sperre = threading.Lock()


def lies_wav(daten: bytes) -> np.ndarray:
    """WAV (PCM 16 Bit) → Mono, 16 kHz, Werte zwischen -1 und 1."""
    try:
        with wave.open(io.BytesIO(daten)) as w:
            if w.getsampwidth() != 2:
                raise ValueError("nur 16-Bit-PCM")
            rate, kanaele = w.getframerate(), w.getnchannels()
            roh = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    except (wave.Error, EOFError, ValueError) as fehler:
        raise HTTPException(400, f"Bitte WAV mit 16-Bit-PCM schicken ({fehler}).") from fehler
    ton = roh.astype(np.float32) / 32768.0
    if kanaele > 1:
        ton = ton.reshape(-1, kanaele).mean(axis=1)
    if rate != ABTASTRATE and len(ton):
        ziel = np.linspace(0, len(ton) - 1, int(len(ton) * ABTASTRATE / rate))
        ton = np.interp(ziel, np.arange(len(ton)), ton).astype(np.float32)
    return ton


def sicherheit(no_speech_prob: float, avg_logprob: float) -> dict[str, float]:
    """Sicherheitswerte eines Abschnitts, immer als echte Zahlen.

    Bei stark übersteuertem Ton verrechnet sich Whisper: avg_logprob ist dann NaN und der Text
    Unsinn („!“). JSON kennt kein NaN, die Antwort würde scheitern. Solche Abschnitte gelten
    als Stille, damit sie überall herausfallen.
    """
    if not math.isfinite(avg_logprob):
        return {"no_speech_prob": 1.0, "avg_logprob": -100.0}
    # NaN heißt hier nur: Das Modell kennt kein Zeichen für Stille.
    stille = float(no_speech_prob) if math.isfinite(no_speech_prob) else 0.0
    return {"no_speech_prob": stille, "avg_logprob": float(avg_logprob)}


def wahrscheinlichkeit(wert: float) -> float:
    return float(wert) if math.isfinite(wert) else 0.0


class MlxWhisper:
    """Apple-Chip: mlx-whisper."""

    def __init__(self) -> None:
        import importlib

        import mlx.core as mx
        import mlx_whisper
        from mlx_whisper import audio

        self._mlx_whisper = mlx_whisper
        self._audio = audio
        self._dtype = mx.float16
        halter = importlib.import_module("mlx_whisper.transcribe").ModelHolder
        self._modell = halter.get_model(MODELL, self._dtype)

    def waehle_sprache(self, ton: np.ndarray, erlaubt: list[str]) -> str:
        mel = self._audio.log_mel_spectrogram(ton, n_mels=self._modell.dims.n_mels)
        mel = self._audio.pad_or_trim(mel, self._audio.N_FRAMES, axis=-2).astype(self._dtype)
        _, wahrscheinlich = self._modell.detect_language(mel)
        return max(erlaubt, key=lambda code: wahrscheinlich.get(code, 0.0))

    def erkenne(self, ton: np.ndarray, sprache: str | None, hinweis: str | None, woerter: bool = False):
        ergebnis = self._mlx_whisper.transcribe(
            ton,
            path_or_hf_repo=MODELL,
            language=sprache,
            initial_prompt=hinweis,
            condition_on_previous_text=False,
            temperature=0.0,
            word_timestamps=woerter,
            verbose=None,
        )
        segmente = [
            {
                "text": s["text"],
                **sicherheit(s.get("no_speech_prob", 0.0), s.get("avg_logprob", 0.0)),
                "words": [
                    {"word": w["word"], "probability": wahrscheinlichkeit(w["probability"])}
                    for w in s.get("words", [])
                ],
            }
            for s in ergebnis.get("segments", [])
        ]
        return segmente, ergebnis.get("language") or sprache or ""


class FasterWhisper:
    """Alle anderen Rechner: faster-whisper (CTranslate2)."""

    def __init__(self) -> None:
        from faster_whisper import WhisperModel

        try:
            self._modell = WhisperModel(MODELL, device="cuda", compute_type="float16")
        except Exception:  # keine NVIDIA-Karte oder kein CUDA eingerichtet
            self._modell = WhisperModel(MODELL, device="cpu", compute_type="int8")

    def waehle_sprache(self, ton: np.ndarray, erlaubt: list[str]) -> str:
        _, _, alle = self._modell.detect_language(ton)
        wahrscheinlich = dict(alle)
        return max(erlaubt, key=lambda code: wahrscheinlich.get(code, 0.0))

    def erkenne(self, ton: np.ndarray, sprache: str | None, hinweis: str | None, woerter: bool = False):
        roh, info = self._modell.transcribe(
            ton,
            language=sprache,
            initial_prompt=hinweis,
            condition_on_previous_text=False,
            temperature=0.0,
            beam_size=5,
            word_timestamps=woerter,
        )
        segmente = [
            {
                "text": s.text,
                **sicherheit(s.no_speech_prob, s.avg_logprob),
                "words": [
                    {"word": w.word, "probability": wahrscheinlichkeit(w.probability)} for w in (s.words or [])
                ],
            }
            for s in roh
        ]
        return segmente, info.language


def als_text(segmente: list[dict]) -> str:
    """Abschnitte, die Whisper selbst für Stille hält und nur geraten hat, bleiben weg."""
    return "".join(
        s["text"] for s in segmente if not (s["no_speech_prob"] > 0.6 and s["avg_logprob"] < -1.0)
    ).strip()


print(f"Lade Whisper-Modell {MODELL} … (beim ersten Mal dauert das einige Minuten)", flush=True)
whisper = MlxWhisper() if AUF_MAC else FasterWhisper()
# Einmal warmlaufen, damit die erste echte Äußerung nicht warten muss.
whisper.erkenne(np.zeros(ABTASTRATE, dtype=np.float32), "de", None)
print("Spracherkennung bereit.", flush=True)

app = FastAPI(title="Aufklärung – Spracherkennung", docs_url=None, redoc_url=None)


@app.get("/")
def bereit():
    return {"bereit": True, "modell": MODELL}


@app.post("/v1/audio/transcriptions")
def transkribiere(
    file: UploadFile = File(...),
    language: str | None = Form(None),
    languages: str | None = Form(None),
    prompt: str | None = Form(None),
    segmente: bool = Form(False),
    woerter: bool = Form(False),
    # Von OpenAI-Clients mitgeschickt, hier ohne Bedeutung:
    model: str | None = Form(None),
    response_format: str | None = Form(None),
):
    ton = lies_wav(file.file.read())
    dauer = len(ton) / ABTASTRATE
    if dauer < 0.2:
        return {"text": "", "language": language or "", "duration": dauer, "segments": []}

    with sperre:
        sprache = language or None
        erlaubt = [c.strip().lower() for c in (languages or "").split(",") if c.strip()]
        if not sprache and len(erlaubt) == 1:
            sprache = erlaubt[0]
        elif not sprache and erlaubt:
            sprache = whisper.waehle_sprache(ton, erlaubt)
        teile, erkannt = whisper.erkenne(ton, sprache, prompt or None, woerter)

    antwort = {"text": als_text(teile), "language": erkannt, "duration": dauer}
    if segmente or woerter:
        antwort["segments"] = teile
    return antwort


if __name__ == "__main__":
    uvicorn.run(
        app,
        host=os.environ.get("ERKENNUNG_HOST", "127.0.0.1"),
        port=int(os.environ.get("ERKENNUNG_PORT", "8178")),
        log_level="warning",
        access_log=False,
    )
