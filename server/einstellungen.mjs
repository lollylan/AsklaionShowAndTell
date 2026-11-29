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
