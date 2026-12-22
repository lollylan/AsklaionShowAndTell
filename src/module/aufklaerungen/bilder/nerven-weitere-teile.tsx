import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile } from './bausteine';

// Gemeinsame Formen für die Zeichnungen aus daten/nerven-weitere.ts (Gehirnerschütterung,
// Zittern, Multiple Sklerose, Trigeminusneuralgie). Kein default-Export: Diese Datei ist keine
// eigene Zeichnung.

/** Zwei Paar Bögen links und rechts von (0, 0): „hier zittert es“. `w` = halber Abstand. */
export function Zitterbogen({ w = 90, h = 30, farbe = F.kupferHell }: { w?: number; h?: number; farbe?: string }) {
  return (
    <g fill="none" stroke={farbe} strokeWidth="4" strokeLinecap="round">
      <path d={`M${-w} ${-h} Q${-w - 12} 0 ${-w} ${h} M${w} ${-h} Q${w + 12} 0 ${w} ${h}`} />
      <path d={`M${-w - 16} ${-h * 0.6} Q${-w - 24} 0 ${-w - 16} ${h * 0.6} M${w + 16} ${-h * 0.6} Q${w + 24} 0 ${w + 16} ${h * 0.6}`} opacity="0.6" />
    </g>
  );
}

/** Tasse mit Henkel um (0, 0), etwa 120 breit und 100 hoch. `fuellung` 0 bis 1. */
export function Tasse({ fuellung = 0.8, hand = false }: { fuellung?: number; hand?: boolean }) {
  const oben = 40 - 80 * fuellung;
  return (
    <g>
      <path d="M44 -24 Q82 -24 82 6 Q82 34 40 30" {...KONTUR} strokeWidth="8" />
      <path d="M-50 -46 L50 -46 L42 40 Q40 50 30 50 L-30 50 Q-40 50 -42 40 Z" {...KONTUR} fill={F.creme} />
      <path d={`M-${48 - (oben + 46) * 0.09} ${oben} L${48 - (oben + 46) * 0.09} ${oben} L40 38 Q39 44 32 44 L-32 44 Q-39 44 -40 38 Z`} fill={F.petrolHell} />
      {hand && (
        <g>
          {[-30, -8, 14].map((y) => (
            <rect key={y} x="-62" y={y} width="78" height="19" rx="9.5" {...KONTUR} strokeWidth="3" fill={F.petrol} />
          ))}
          <path d="M-62 -34 L-110 -20 L-120 60 L-70 44 L-62 34 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        </g>
      )}
    </g>
  );
}

/** Stielglas um (0, 0), etwa 70 breit und 130 hoch. */
export function Stielglas() {
  return (
    <g>
      <path d="M-34 -64 L34 -64 Q34 -6 0 0 Q-34 -6 -34 -64 Z" {...KONTUR} fill={F.petrolDunkel} />
      <path d="M-31 -36 L31 -36 Q26 -6 0 -3 Q-26 -6 -31 -36 Z" fill={F.kupferHell} />
      <path d="M0 0 L0 50 M-26 56 L26 56" {...KONTUR} />
    </g>
  );
}

/** Blutröhrchen um (0, 0), etwa 40 breit und 130 hoch. */
export function Roehrchen() {
  return (
    <g>
      <path d="M-18 -44 L-18 44 Q-18 62 0 62 Q18 62 18 44 L18 -44 Z" {...KONTUR} fill={F.creme} />
      <path d="M-15 -4 L-15 44 Q-15 59 0 59 Q15 59 15 44 L15 -4 Z" fill={F.kupfer} />
      <rect x="-24" y="-66" width="48" height="24" rx="6" {...KONTUR} fill={F.petrolHell} />
    </g>
  );
}

/**
 * Eine Zeile aus Zeichen (um (0, 0) gezeichnet, links) und zwei Zeilen Text rechts daneben.
 * `y` ist die Mitte der Zeile.
 */
export function Reihe({
  y,
  ab,
  etikett,
  unterzeile,
  farbe = F.linie,
  children,
}: {
  y: number;
  ab: number;
  etikett: string;
  unterzeile: string;
  farbe?: string;
  children: ReactNode;
}) {
  return (
    <Folge ab={ab}>
      <g transform={`translate(160 ${y})`}>{children}</g>
      <Etikett x={320} y={y - 6} farbe={farbe}>
        {etikett}
      </Etikett>
      <Unterzeile x={320} y={y + 30}>
        {unterzeile}
      </Unterzeile>
    </Folge>
  );
}
