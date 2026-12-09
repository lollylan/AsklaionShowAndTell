// Medikamentenfavoriten der Praxis (src/module/notizen/favoriten.ts): Gruppen häufig verordneter
// Medikamente mit fertiger Dosierung. Gepflegt im Arztfenster unter Einstellungen →
// Medikamentenfavoriten, gespeichert in medikamente-favoriten.json neben package.json (nicht
// eingecheckt) und für alle Zimmer gleich. Ohne Datei schickt der Server `gruppen: null`; dann
// gilt die mitgelieferte Liste aus dem Browser.

import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DATEI = fileURLToPath(new URL('../medikamente-favoriten.json', import.meta.url));
const HOECHSTENS_GRUPPEN = 30;
const HOECHSTENS_JE_GRUPPE = 40;

const text = (w, laenge) => (typeof w === 'string' ? w.trim().slice(0, laenge) : '');
const id = (w) => text(w, 60).replace(/[^\w-]/g, '') || Math.random().toString(36).slice(2, 10);

/** Bereinigt eine Liste aus dem Browser; null, wenn sie keine ist. */
export function pruefeFavoriten(roh) {
  if (!Array.isArray(roh)) return null;
  const gruppen = [];
  for (const g of roh.slice(0, HOECHSTENS_GRUPPEN)) {
    if (!g || typeof g !== 'object') continue;
    const titel = text(g.titel, 80);
    if (!titel) continue;
    const medikamente = [];
    for (const m of Array.isArray(g.medikamente) ? g.medikamente.slice(0, HOECHSTENS_JE_GRUPPE) : []) {
      if (!m || typeof m !== 'object') continue;
      const name = text(m.name, 120);
      if (!name) continue;
      const schema = Array.isArray(m.dosis?.schema) ? m.dosis.schema : [];
      medikamente.push({
        id: id(m.id),
        name,
        staerke: text(m.staerke, 40),
        einheit: text(m.einheit, 40),
        dosis: {
          schema: [0, 1, 2, 3].map((i) => text(schema[i], 10)),
          frei: text(m.dosis?.frei, 120),
        },
        grund: text(m.grund, 120),
        hinweis: text(m.hinweis, 300),
      });
    }
    gruppen.push({ id: id(g.id), titel, medikamente });
  }
  return gruppen;
}

/** @param {(raum: string | null, nachricht: object) => void} sendeAnSteuerung */
export function erzeugeFavoriten(sendeAnSteuerung) {
  /** @type {object[] | null} */
  let gruppen = null;
  if (existsSync(DATEI)) {
    try {
      gruppen = pruefeFavoriten(JSON.parse(readFileSync(DATEI, 'utf8')).gruppen);
    } catch (fehler) {
      console.error(`Medikamentenfavoriten in ${DATEI} sind nicht lesbar, es gelten die mitgelieferten: ${fehler.message}`);
    }
  }
  const nachricht = () => ({ t: 'favoriten', gruppen });

  return {
    /** Neues Steuerfenster: aktuelle Liste schicken. */
    beiHallo(ws) {
      ws.send(JSON.stringify(nachricht()));
    },

    /** true, wenn die Nachricht hierher gehörte. */
    beiNachricht(ws, rolle, n) {
      if (n.t !== 'favoriten-setzen') return false;
      if (rolle !== 'arzt') return true;
      const neu = n.gruppen === null ? null : pruefeFavoriten(n.gruppen);
      if (n.gruppen !== null && !neu) return true;
      try {
        if (neu) writeFileSync(DATEI, JSON.stringify({ gruppen: neu }, null, 2) + '\n', 'utf8');
        else rmSync(DATEI, { force: true });
      } catch (fehler) {
        console.error(`Medikamentenfavoriten lassen sich nicht speichern (${DATEI}): ${fehler.message}`);
        ws.send(
          JSON.stringify({ t: 'favoriten-fehler', text: `Der Server kann die Datei nicht schreiben (${DATEI}).` }),
        );
        return true;
      }
      gruppen = neu;
      sendeAnSteuerung(null, nachricht());
      return true;
    },
  };
}
