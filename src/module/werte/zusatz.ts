// Zusätzliche Einträge in „Werte einordnen“, die mehr als eine Zahl auf einer Skala sind und
// deshalb ihre eigene Steuerung und Bühne mitbringen (z. B. die Eisenwerte). Sie liegen unter
// src/privat/werte/<name>/index.ts und fehlen in der öffentlichen Demo (werkzeuge/gesperrt.txt);
// die Liste ist dann einfach leer.

import type { ComponentType } from 'react';
import type { BuehneProps, SteuerungProps } from '../../kern/typen';
import type { WerteZustand } from './index';

export interface ZusatzWert<Z extends object = object> {
  id: string;
  name: string;
  zusatz: string;
  begriffe: string;
  startZustand: Z;
  /** Eingabe beim Arzt; mit `schliessen` auch als Pult, ohne als Vorgabe im Tablet-Modus. */
  Steuerung: ComponentType<SteuerungProps<Z> & { schliessen?: () => void }>;
  Buehne: ComponentType<BuehneProps<Z>>;
  /** Die Eingaben in einer Zeile für den Tablet-Modus – oder null. */
  vorgabeText?: (zustand: Z) => string | null;
  /** Was der Handzettel braucht, als Text hinter dem „@“ der Eintrags-id – oder null. */
  verpacke?: (zustand: Z) => string | null;
  /** Druckfassung; bekommt den Text aus `verpacke` (leer, wenn nichts eingegeben ist). */
  Handzettel?: ComponentType<{ paket: string }>;
}

/** Hilft beim Anlegen: prüft den Zustandstyp, liefert ihn für die Liste unten ohne Typ. */
export function definiereZusatz<Z extends object>(wert: ZusatzWert<Z>): ZusatzWert {
  return wert as unknown as ZusatzWert;
}

const dateien = import.meta.glob<{ default: ZusatzWert | null }>('../../privat/werte/*/index.ts', {
  eager: true,
});

export const ZUSATZWERTE: ZusatzWert[] = Object.values(dateien)
  .map((datei) => datei.default)
  .filter((wert): wert is ZusatzWert => Boolean(wert?.id));

export function findeZusatz(id: string | null): ZusatzWert | undefined {
  return id ? ZUSATZWERTE.find((w) => w.id === id) : undefined;
}

/** Zustand eines Zusatzwerts; fehlende Felder kommen aus seinem Startzustand. */
export function zusatzZustand(zustand: WerteZustand, wert: ZusatzWert): object {
  return { ...wert.startZustand, ...zustand.zusatz?.[wert.id] };
}

/** `aendern` für einen Zusatzwert: schreibt in zustand.zusatz[id]. */
export function zusatzAendern(
  wert: ZusatzWert,
  aendern: SteuerungProps<WerteZustand>['aendern'],
): SteuerungProps<object>['aendern'] {
  return (aenderung) =>
    aendern((alt) => {
      const bisher = zusatzZustand(alt, wert);
      const neu = typeof aenderung === 'function' ? aenderung(bisher) : { ...bisher, ...aenderung };
      return { ...alt, zusatz: { ...alt.zusatz, [wert.id]: neu } };
    });
}
