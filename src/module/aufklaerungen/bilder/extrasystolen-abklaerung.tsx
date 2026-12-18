import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

const ZEILEN = [40, 210, 380, 550];
const HOEHE = 140;

function Schritt({ i, ab, etikett, unterzeile, children }: { i: number; ab: number; etikett: string; unterzeile: string; children: ReactNode }) {
  const y = ZEILEN[i];
  return (
    <Folge ab={ab}>
      <rect x="40" y={y} width="640" height={HOEHE} rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(140 ${y + HOEHE / 2})`}>{children}</g>
      <Etikett x={250} y={y + 62}>
        {etikett}
      </Etikett>
      <Unterzeile x={250} y={y + 98}>
        {unterzeile}
      </Unterzeile>
    </Folge>
  );
}

/** Abklärung bei Herzstolpern: EKG, Langzeit-EKG, Blutwerte, bei Bedarf Herzultraschall. */
export default function ExtrasystolenAbklaerung() {
  return (
    <Zeichnung titel="Vier Schritte untereinander: EKG, die Herzstromkurve; Langzeit-EKG über einen Tag oder länger; Blutwerte mit Kalium, Magnesium und Schilddrüse; Herzultraschall bei Verdacht auf eine Herzkrankheit">
      <Schritt i={0} ab={0.5} etikett="EKG" unterzeile="Herzstromkurve">
        <rect x="-74" y="-40" width="148" height="80" rx="8" {...KONTUR} fill={F.creme} />
        <path d="M-64 8 H-38 L-32 16 L-24 -26 L-16 22 L-10 8 H14 L20 16 L28 -26 L36 22 L42 8 H64" fill="none" stroke={F.petrolDunkel} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      </Schritt>

      <Schritt i={1} ab={1.3} etikett="Langzeit-EKG" unterzeile="einen Tag oder länger">
        <path d="M-12 -2 Q-30 -26 -54 -34 M0 -4 V-38 M12 -2 Q30 -26 54 -34" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <circle cx="-54" cy="-34" r="9" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <circle cx="0" cy="-42" r="9" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <circle cx="54" cy="-34" r="9" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="-36" y="-4" width="72" height="50" rx="10" {...KONTUR} fill={F.petrolHell} />
        <circle cx="18" cy="20" r="6" fill={F.kupferHell} />
      </Schritt>

      <Schritt i={2} ab={2.1} etikett="Blutwerte" unterzeile="Kalium, Magnesium, Schilddrüse">
        <path d="M-20 -50 C-20 -50 -52 -6 -52 14 A32 32 0 0 0 12 14 C12 -6 -20 -50 -20 -50 Z" {...KONTUR} fill={F.kupfer} />
        <rect x="30" y="-46" width="28" height="92" rx="12" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="35" y="0" width="18" height="40" rx="8" fill={F.kupfer} />
      </Schritt>

      <Schritt i={3} ab={2.9} etikett="Herzultraschall" unterzeile="bei Verdacht auf Herzkrankheit">
        <g transform="translate(0 4)">
          <path d="M-20 -6 L-62 34 A60 60 0 0 0 22 34 Z" fill={F.leise} opacity="0.35" />
          <rect x="-34" y="-48" width="28" height="42" rx="10" {...KONTUR} fill={F.petrolHell} transform="rotate(-20 -20 -27)" />
          <path d="M-6 28 C-26 14 -30 0 -18 -2 C-10 -3 -6 4 -6 4 C-6 4 -2 -3 6 -2 C18 0 14 14 -6 28 Z" fill={F.kupferHell} transform="translate(-14 4)" />
        </g>
      </Schritt>
    </Zeichnung>
  );
}
