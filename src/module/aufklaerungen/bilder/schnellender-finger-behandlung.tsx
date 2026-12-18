import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Spritze } from './hand-herz-teile';

const ZEILEN = [50, 270, 490];
const HOEHE = 170;

function Stufe({ y, ab, etikett, unterzeile, children }: { y: number; ab: number; etikett: string; unterzeile: string; children: ReactNode }) {
  return (
    <Folge ab={ab}>
      <rect x="40" y={y} width="640" height={HOEHE} rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(150 ${y + HOEHE / 2})`}>{children}</g>
      <Etikett x={270} y={y + 76}>
        {etikett}
      </Etikett>
      <Unterzeile x={270} y={y + 114}>
        {unterzeile}
      </Unterzeile>
    </Folge>
  );
}

/** Stufenplan beim schnellenden Finger: Schiene, Kortisonspritze, Ringbandspaltung. */
export default function SchnellenderFingerBehandlung() {
  return (
    <Zeichnung titel="Drei Stufen untereinander: zuerst schonen und nachts eine Schiene für einige Wochen; reicht das nicht, eine Kortisonspritze in die Sehnenscheide; zuletzt eine kleine Operation, bei der das Ringband gespalten wird">
      {/* Finger auf einer Schiene, dazu der Mond für „nachts“ */}
      <Stufe y={ZEILEN[0]} ab={0.5} etikett="Schonen und Schiene" unterzeile="nachts, einige Wochen">
        <rect x="-84" y="2" width="150" height="14" rx="5" fill={F.leise} />
        <rect x="-80" y="-24" width="150" height="26" rx="13" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <rect x="-46" y="-30" width="16" height="50" rx="4" fill={F.creme} opacity="0.85" />
        <rect x="26" y="-30" width="16" height="50" rx="4" fill={F.creme} opacity="0.85" />
        <path d="M0 -18 A18 18 0 1 0 18 0 A14 14 0 0 1 0 -18 Z" fill={F.kupferHell} transform="translate(80 -50)" />
      </Stufe>

      {/* Spritze */}
      <Stufe y={ZEILEN[1]} ab={1.7} etikett="Kortisonspritze" unterzeile="in die Sehnenscheide">
        <Spritze />
      </Stufe>

      {/* Ringband gespalten, die Sehne liegt frei */}
      <Stufe y={ZEILEN[2]} ab={2.9} etikett="kleine Operation" unterzeile="Ringband wird gespalten">
        <rect x="-96" y="-12" width="192" height="24" rx="12" fill={F.creme} />
        <path d="M-40 -34 L-8 -34 L-8 34 L-40 34 Z" {...KONTUR} fill={F.petrol} />
        <path d="M8 -34 L40 -34 L40 34 L8 34 Z" {...KONTUR} fill={F.petrol} />
        <line x1="0" y1="-52" x2="0" y2="52" stroke={F.kupfer} strokeWidth="4" strokeDasharray="8 7" strokeLinecap="round" />
      </Stufe>

      <Folge ab={1.4}>
        <Pfeil d={`M150 ${ZEILEN[0] + HOEHE + 6} V${ZEILEN[1] - 10}`} farbe={F.leise} breite={4} />
      </Folge>
      <Folge ab={2.6}>
        <Pfeil d={`M150 ${ZEILEN[1] + HOEHE + 6} V${ZEILEN[2] - 10}`} farbe={F.leise} breite={4} />
      </Folge>
    </Zeichnung>
  );
}
