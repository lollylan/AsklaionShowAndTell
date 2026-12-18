import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Zeichnung } from './bausteine';

const B = 310;
const H = 200;
const SPALTEN = [40, 370];
const ZEILEN = [40, 260, 480];

function Feld({ i, ab, etikett, children }: { i: number; ab: number; etikett: string; children: ReactNode }) {
  const x = SPALTEN[i % 2];
  const y = ZEILEN[Math.floor(i / 2)];
  return (
    <Folge ab={ab}>
      <rect x={x} y={y} width={B} height={H} rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(${x + B / 2} ${y + 76}) scale(0.68)`}>{children}</g>
      <Etikett x={x + B / 2} y={y + 176} anker="middle">
        {etikett}
      </Etikett>
    </Folge>
  );
}

const DAMPF = 'M-16 -36 Q-26 -50 -16 -64 Q-6 -78 -16 -92 M14 -36 Q4 -50 14 -64 Q24 -78 14 -92';

/** Häufige Auslöser von Herzstolpern als sechs Felder, zwei je Zeile. */
export default function ExtrasystolenAusloeser() {
  return (
    <Zeichnung titel="Sechs Felder mit häufigen Auslösern von Herzstolpern: Kaffee, Alkohol, Stress, Schlafmangel, Rauchen und die Schilddrüse">
      <Feld i={0} ab={0.5} etikett="Kaffee">
        <path d="M-50 -24 H40 V20 Q40 52 8 52 H-18 Q-50 52 -50 20 Z" {...KONTUR} fill={F.petrol} />
        <path d="M40 -8 Q70 -8 70 14 Q70 34 40 32" {...KONTUR} />
        <path d={DAMPF} fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Feld>

      <Feld i={1} ab={0.9} etikett="Alkohol">
        <path d="M-26 -30 H26 Q24 0 0 6 Q-24 0 -26 -30 Z" fill={F.kupfer} />
        <path d="M-38 -76 H38 Q38 4 0 10 Q-38 4 -38 -76 Z" {...KONTUR} />
        <path d="M0 10 V56 M-28 58 H28" {...KONTUR} />
      </Feld>

      <Feld i={2} ab={1.3} etikett="Stress">
        <path d="M14 -80 L-34 8 H0 L-16 76 L38 -16 H4 Z" {...KONTUR} fill={F.kupferHell} />
      </Feld>

      <Feld i={3} ab={1.7} etikett="Schlafmangel">
        <path d="M-4 -66 A64 64 0 1 0 60 8 A48 48 0 0 1 -4 -66 Z" {...KONTUR} fill={F.kupferHell} />
        <circle cx="50" cy="-50" r="6" fill={F.leise} />
        <circle cx="72" cy="-20" r="4" fill={F.leise} />
      </Feld>

      <Feld i={4} ab={2.1} etikett="Rauchen">
        <rect x="-74" y="20" width="130" height="24" rx="4" {...KONTUR} fill={F.creme} />
        <rect x="-74" y="20" width="36" height="24" rx="4" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <rect x="56" y="22" width="14" height="20" rx="3" fill={F.kupfer} />
        <path d="M62 8 Q50 -10 62 -28 Q74 -46 62 -64" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Feld>

      <Feld i={5} ab={2.5} etikett="Schilddrüse">
        <ellipse cx="-30" cy="0" rx="26" ry="50" transform="rotate(-14 -30 0)" {...KONTUR} fill={F.petrolHell} />
        <ellipse cx="30" cy="0" rx="26" ry="50" transform="rotate(14 30 0)" {...KONTUR} fill={F.petrolHell} />
        <rect x="-16" y="10" width="32" height="22" fill={F.petrolHell} />
        <path d="M-12 10 H12 M-12 32 H12" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      </Feld>
    </Zeichnung>
  );
}
