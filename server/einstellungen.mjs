// Einstellungen des Servers.
//
// Ohne eigene Datei gelten die Vorgaben unten: alles auf diesem Rechner. Wer etwas ändern
// will, kopiert  einstellungen.beispiel.json  nach  einstellungen.json  (neben package.json)
// und trägt nur ein, was abweicht – zum Beispiel die Adresse des Rechners, auf dem
// Spracherkennung und Übersetzung laufen. Anderer Ort für die Datei: Umgebungsvariable
// AUFKLAERUNG_EINSTELLUNGEN.

import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const VORGABEN = {
  /** Eigenes Zertifikat: Im Praxisnetz geben Browser das Mikrofon nur über https frei. */
  https: { zertifikat: '', schluessel: '' },
  dolmetscher: {
    /** false schaltet die Live-Übersetzung ganz ab (Knopf verschwindet). */
    an: true,
    /** Whisper-Server mit OpenAI-Schnittstelle, z. B. sprachdienst/erkennung.py. */
    erkennung: {
      url: 'http://127.0.0.1:8178/v1/audio/transcriptions',
      modell: 'whisper-large-v3-turbo',
      schluessel: '',
    },
    /** Sprachmodell mit OpenAI-Schnittstelle, z. B. Ollama. */
    uebersetzung: {
      url: 'http://127.0.0.1:11434/v1/chat/completions',
      modell: 'gemma4:12b',
      schluessel: '',
      /**
       * Wird unverändert in jede Anfrage gemischt. Die Vorgabe schaltet bei Modellen, die vor
       * der Antwort „nachdenken“, das Nachdenken ab – sonst dauert jeder Satz zehn Sekunden
       * und mehr. Versteht ein Server das Feld nicht: "reasoning_effort": null eintragen.
       */
      zusatz: { reasoning_effort: 'none' },
    },
    /** So lange muss es still sein, bis eine Äußerung als beendet gilt (Millisekunden). */
    pauseMs: 700,
    /** Spätestens nach dieser Zeit wird eine Äußerung übersetzt, auch ohne Pause. */
    hoechstdauerMs: 25000,
  },
  /**
   * Transkriptionsassistent: schreibt das Gespräch mit und fasst es am Ende so zusammen, wie
   * das Praxisprogramm es braucht (server/transkription.mjs). Die Ausgabeformate (Prompts)
   * pflegt die Praxis im Arztfenster unter „Einstellungen“.
   */
  transkription: {
    /** false schaltet ihn auf diesem Server ganz ab. */
    an: true,
    /**
     * Whisper-Server wie beim Dolmetscher ({ url, modell, schluessel }). null = derselbe wie
     * dolmetscher.erkennung, damit Whisper nur einmal im Speicher liegt.
     */
    erkennung: null,
    /**
     * Sprachmodell für die Dokumentation. Endet die Adresse auf /api/chat, wird Ollama direkt
     * angesprochen – nur dort lässt sich die Kontextlänge setzen; über die OpenAI-Schnittstelle
     * schneidet Ollama lange Gespräche stillschweigend ab. Jede andere Adresse gilt als
     * OpenAI-Schnittstelle (…/v1/chat/completions).
     */
    zusammenfassung: {
      url: 'http://127.0.0.1:11434/api/chat',
      modell: 'gemma4:12b',
      schluessel: '',
      /** Kontextlänge in Token (nur Ollama). 16384 reicht für rund 40 Minuten Gespräch. */
      kontext: 16384,
      temperatur: 0.2,
      /** Wird unverändert in jede Anfrage gemischt; think: false schaltet das Nachdenken ab. */
      zusatz: { think: false },
    },
    /** Hinweis für Whisper: Wörter, die es kennen soll (höchstens rund 150 Wörter). */
    hinweis:
      'Gespräch in einer Hausarztpraxis über Beschwerden, Befunde und Medikamente. ' +
      'Ramipril, Bisoprolol, Metoprolol, Amlodipin, Candesartan, Torasemid, Atorvastatin, ' +
      'Apixaban, Eliquis, Rivaroxaban, Xarelto, Metformin, Jardiance, Ozempic, L-Thyroxin, ' +
      'Pantoprazol, Ibuprofen, Metamizol, Novalgin, Amoxicillin, Cefuroxim, Salbutamol, ' +
      'Prednisolon, Sertralin, Mirtazapin, HbA1c, TSH, CRP, EKG, Sonografie.',
    /** Nach so vielen Sekunden wird an der nächsten Sprechpause ein Abschnitt erkannt. */
    abschnittS: 20,
    /** Spätestens dann wird geschnitten, auch ohne Pause. */
    abschnittHoechstS: 30,
    /** Datei mit den Ausgabeformaten der Praxis. Leer = transkription-formate.json neben package.json. */
    formate: '',
    /** Datei mit den Normalbefunden der Praxis. Leer = transkription-normbefunde.json neben package.json. */
    normbefunde: '',
  },
};

const istObjekt = (w) => w !== null && typeof w === 'object' && !Array.isArray(w);

function mische(vorgabe, eigen) {
  if (!istObjekt(eigen)) return vorgabe;
  const ergebnis = { ...vorgabe };
  for (const [name, wert] of Object.entries(eigen)) {
    ergebnis[name] = istObjekt(vorgabe[name]) && istObjekt(wert) ? mische(vorgabe[name], wert) : wert;
  }
  return ergebnis;
}

export function liesEinstellungen() {
  const pfad =
    process.env.AUFKLAERUNG_EINSTELLUNGEN ||
    fileURLToPath(new URL('../einstellungen.json', import.meta.url));
  if (!existsSync(pfad)) return VORGABEN;
  try {
    return mische(VORGABEN, JSON.parse(readFileSync(pfad, 'utf8')));
  } catch (fehler) {
    console.error(`Einstellungen in ${pfad} sind nicht lesbar, es gelten die Vorgaben: ${fehler.message}`);
    return VORGABEN;
  }
}
