import type { ComponentType, RefObject } from 'react';
import type { SitzungsZustand } from '../kern/typen';

/** Was eine Einblendung über der Bühne bekommt. */
export interface EinblendungProps {
  zustand: SitzungsZustand;
  /** true in der kleinen Vorschau des Arztfensters. */
  vorschau: boolean;
  /** Der gerade gezeigte Inhalt, etwa um freie Stellen zu finden, die nichts verdecken. */
  inhalt: RefObject<HTMLElement>;
}

// Zusätzliche Ebenen über dem Bühneninhalt, die nur die Praxisfassung hat: je Datei unter
// src/privat/buehne/ eine Komponente als default-Export. In der öffentlichen Demo sind diese
// Dateien leer (werkzeuge/gesperrt.txt), im öffentlichen Quelltext fehlen sie; dann bleibt die
// Liste leer.
const dateien = import.meta.glob<{ default: ComponentType<EinblendungProps> | null }>(
  ['../privat/buehne/*.tsx'],
  { eager: true },
);

const einblendungen = Object.values(dateien)
  .map((datei) => datei.default)
  .filter((e): e is ComponentType<EinblendungProps> => typeof e === 'function');

export function Einblendungen(props: EinblendungProps) {
  return (
    <>
      {einblendungen.map((Einblendung, i) => (
        <Einblendung key={i} {...props} />
      ))}
    </>
  );
}
