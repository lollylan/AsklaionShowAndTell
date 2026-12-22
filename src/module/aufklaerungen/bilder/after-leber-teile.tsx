import type { ReactNode } from 'react';
import { F } from './bausteine';

// Gemeinsame Teile für die Zeichnungen zu Leberzirrhose und Eisenspeicherkrankheit:
// ein Oberkörper von vorn mit den Organen an ihrem Platz. Kein default-Export: Diese Datei
// ist keine eigene Zeichnung.

/** Leber von vorn, Mittelpunkt (0, 0), etwa 300 breit; großer Lappen links im Bild. */
export const LEBER =
  'M-150 -40 C-150 -92 -60 -96 20 -86 C90 -78 150 -70 150 -44 C150 -18 100 12 40 40 ' +
  'C-20 70 -80 96 -118 82 C-148 68 -150 22 -150 -40 Z';

/** Geschrumpfte, höckerige Leber (Zirrhose), Mittelpunkt (0, 0), etwa 250 breit. */
export const LEBER_KNOTIG =
  'M-120 -30 C-128 -58 -100 -78 -78 -70 C-62 -88 -30 -84 -14 -72 C6 -86 40 -80 52 -64 ' +
  'C76 -72 108 -60 118 -38 C124 -18 100 -2 82 6 C76 22 50 34 30 36 C22 54 -8 62 -28 60 ' +
  'C-40 76 -74 80 -92 66 C-114 60 -124 36 -116 14 C-128 2 -128 -18 -120 -30 Z';

/** Umriss des Oberkörpers (ohne Kopf), unten offen; `dick` wölbt den Bauch vor. */
export function rumpfPfad(dick = false): string {
  const b = dick ? 24 : 0;
  return (
    `M342 150 L342 168 C312 176 280 180 266 204 C254 232 258 300 262 356 ` +
    `C266 420 ${252 - b} 470 ${252 - b} 540 C${254 - b} 600 264 650 272 700 L448 700 ` +
    `C456 650 ${466 + b} 600 ${468 + b} 540 C${468 + b} 470 454 420 458 356 ` +
    `C462 300 466 232 454 204 C440 180 408 176 378 168 L378 150`
  );
}

/** Oberkörper von vorn mit Kopf. `children` liegen im Körper (Organe). */
export function Rumpf({ dick = false, children }: { dick?: boolean; children?: ReactNode }) {
  const d = rumpfPfad(dick);
  return (
    <g>
      <path d={`${d} Z`} fill={F.petrolDunkel} />
      <path d={d} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="360" cy="96" r="54" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      {children}
    </g>
  );
}

/** Leber an ihrem Platz im Rumpf (rechter Oberbauch, im Bild links). */
export function LeberImRumpf({ farbe = F.petrolHell, knotig = false }: { farbe?: string; knotig?: boolean }) {
  return (
    <g transform="translate(330 376) scale(0.36)">
      <path d={knotig ? LEBER_KNOTIG : LEBER} fill={farbe} stroke={F.linie} strokeWidth="8" strokeLinejoin="round" />
    </g>
  );
}

/** Herz an seinem Platz im Rumpf. */
export function HerzImRumpf({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <path
      d="M384 290 C340 258 352 220 384 242 C416 220 428 258 384 290 Z"
      fill={farbe}
      stroke={F.linie}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}

/** Speiseröhre und Magen im Rumpf. */
export function MagenImRumpf() {
  return (
    <g>
      <path d="M362 152 C362 220 366 290 384 344" fill="none" stroke={F.leise} strokeWidth="8" strokeLinecap="round" />
      <path
        d="M382 342 C406 338 426 362 422 386 C418 406 386 408 374 394 C392 386 396 366 382 342 Z"
        fill={F.petrol}
        stroke={F.linie}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Bauchspeicheldrüse im Rumpf, unter dem Magen. */
export function PankreasImRumpf({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <path
      d="M334 446 C344 430 384 432 418 426 C428 426 430 438 420 442 C390 448 364 460 340 458 C330 456 330 450 334 446 Z"
      fill={farbe}
      stroke={F.linie}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}

/** Weinglas um (0, 0), etwa 50 breit und 80 hoch. */
export function Glas() {
  return (
    <g>
      <path d="M-24 -44 L24 -44 C24 -10 12 4 0 4 C-12 4 -24 -10 -24 -44 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M-22 -24 L22 -24 C20 -6 10 2 0 2 C-10 2 -20 -6 -22 -24 Z" fill={F.kupfer} />
      <path d="M0 4 L0 36 M-18 36 L18 36" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Blutstropfen um (0, 0), Spitze oben; r = Radius des runden Teils. */
export function Blutstropfen({ r = 16 }: { r?: number }) {
  return (
    <path
      d={`M0 ${-r * 2.2} C0 ${-r * 2.2} ${-r} ${-r * 0.7} ${-r} 0 A${r} ${r} 0 0 0 ${r} 0 C${r} ${-r * 0.7} 0 ${-r * 2.2} 0 ${-r * 2.2} Z`}
      fill={F.kupfer}
      stroke={F.linie}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  );
}
