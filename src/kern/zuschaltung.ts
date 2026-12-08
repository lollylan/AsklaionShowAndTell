// Zusatzmodule je Gerät ein- und ausblenden (Reiter „Einstellungen“ im Arztfenster).
//
// Ein Modul mit `zuschaltbar` in seiner Definition (siehe typen.ts) erscheint nur, wenn es an
// diesem Rechner eingeschaltet ist: in der Modulleiste, in der Übersicht, in der Suche und im
// Tablet-Modus. Die Wahl merkt sich der Browser dieses Geräts (wie Raum und Modus); ohne Wahl
// gilt `zuschaltbar.vorgabe`. Andere Fenster desselben Browsers ziehen sofort mit.
//
// Code außerhalb eines Moduls, der nur mit ihm Sinn ergibt (etwa die Vortragsknöpfe des
// Roboters in anderen Modulen), fragt istModulAn()/useModulAn().

import { useSyncExternalStore } from 'react';
import type { BeliebigesModul } from './typen';

/** Was sich zuschalten lässt: ein Modul oder eine Zusatzfunktion ohne eigene Bühne. */
type Zuschaltbares = Pick<BeliebigesModul, 'id' | 'zuschaltbar'>;

const PRAEFIX = 'aufklaerung.modul.';

function lies(modul: Zuschaltbares): boolean {
  if (!modul.zuschaltbar) return true;
  try {
    const roh = localStorage.getItem(PRAEFIX + modul.id);
    if (roh === '1') return true;
    if (roh === '0') return false;
  } catch {
    // Ohne Speicher gilt die Vorgabe.
  }
  return modul.zuschaltbar.vorgabe;
}

// Stand je Modul-id; für Module ohne `zuschaltbar` steht nichts drin (= immer an).
const stand = new Map<string, boolean>();
const vorgaben = new Map<string, Zuschaltbares>();
let fassung = 0;
const hoerer = new Set<() => void>();
const melde = () => {
  fassung += 1;
  hoerer.forEach((h) => h());
};

/** Vom Register einmal aufgerufen, sobald alle Module und Zusatzfunktionen bekannt sind. */
export function meldeZuschaltbare(module: Zuschaltbares[]) {
  for (const modul of module) {
    if (!modul.zuschaltbar) continue;
    vorgaben.set(modul.id, modul);
    stand.set(modul.id, lies(modul));
  }
}

window.addEventListener('storage', (e) => {
  if (e.key !== null && !e.key.startsWith(PRAEFIX)) return;
  let geaendert = false;
  for (const [id, modul] of vorgaben) {
    const neu = lies(modul);
    if (stand.get(id) !== neu) {
      stand.set(id, neu);
      geaendert = true;
    }
  }
  if (geaendert) melde();
});

function abonniere(h: () => void) {
  hoerer.add(h);
  return () => {
    hoerer.delete(h);
  };
}

/** false nur für ein zuschaltbares Modul, das an diesem Gerät ausgeschaltet ist. */
export const istModulAn = (id: string) => stand.get(id) ?? true;

/** Wie istModulAn, aber die Komponente zeichnet neu, sobald jemand umschaltet. */
export const useModulAn = (id: string) => useSyncExternalStore(abonniere, () => istModulAn(id));

/** Zeichnet neu, sobald irgendein Modul umgeschaltet wird; Rückgabe nur als Abhängigkeit. */
export const useZuschaltung = () => useSyncExternalStore(abonniere, () => fassung);

/** Abonnieren ohne React, z. B. für Stände, die sich aus mehreren Schaltern ergeben. */
export const beobachteZuschaltung = abonniere;

export function setzeModulAn(id: string, wert: boolean) {
  const modul = vorgaben.get(id);
  if (!modul || stand.get(id) === wert) return;
  stand.set(id, wert);
  try {
    // Gleich der Vorgabe: nichts merken, damit eine spätere neue Vorgabe greift.
    if (wert === modul.zuschaltbar!.vorgabe) localStorage.removeItem(PRAEFIX + id);
    else localStorage.setItem(PRAEFIX + id, wert ? '1' : '0');
  } catch {
    // Ohne Speicher gilt die Wahl nur, bis das Fenster geschlossen wird.
  }
  melde();
}
