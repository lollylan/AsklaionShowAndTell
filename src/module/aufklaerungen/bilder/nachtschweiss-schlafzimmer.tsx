import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Sechs häufige, harmlose Auslöser für nächtliches Schwitzen als Bildzeichen: warmes Zimmer,
// dicke Decke, Alkohol, Essen, Nikotin und Koffein, Stress. In Bewegung erscheinen sie reihum.

function Feld({ x, y, ab, titel, zeile, children }: { x: number; y: number; ab: number; titel: string; zeile: string; children: ReactNode }) {
  return (
    <Folge ab={ab}>
      <circle cx={x} cy={y} r="62" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <g transform={`translate(${x} ${y})`}>{children}</g>
      <Etikett x={x + 82} y={y - 4}>
        {titel}
      </Etikett>
      <Unterzeile x={x + 82} y={y + 28}>
        {zeile}
      </Unterzeile>
    </Folge>
  );
}

const S = { fill: 'none', stroke: F.linie, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export default function NachtschweissSchlafzimmer() {
  return (
    <Zeichnung titel="Sechs häufige Auslöser für Schwitzen in der Nacht: zu warmes Schlafzimmer, zu dicke Decke oder Schlafanzug, Alkohol am Abend, scharfes, spätes oder üppiges Essen, Nikotin und Koffein, Stress, Sorgen und Albträume.">
      <Feld x={96} y={140} ab={0.3} titel="Zu warm" zeile="Schlafzimmer">
        <rect x="-10" y="-40" width="20" height="56" rx="10" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <circle cx="0" cy="26" r="17" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <path d="M0 14 L0 -22" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
      </Feld>
      <Feld x={416} y={140} ab={1} titel="Zu dick" zeile="Decke, Schlafanzug">
        <path d="M-38 22 Q-19 10 0 22 T38 22" {...S} />
        <path d="M-38 2 Q-19 -10 0 2 T38 2" {...S} stroke={F.kupferHell} />
        <path d="M-38 -18 Q-19 -30 0 -18 T38 -18" {...S} stroke={F.kupfer} />
      </Feld>
      <Feld x={96} y={360} ab={1.7} titel="Alkohol" zeile="am Abend">
        <path d="M-22 -36 L22 -36 C22 -4 12 6 0 8 C-12 6 -22 -4 -22 -36 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M0 8 L0 36 M-18 38 L18 38" {...S} />
      </Feld>
      <Feld x={416} y={360} ab={2.4} titel="Essen" zeile="scharf, spät, üppig">
        <ellipse cx="0" cy="20" rx="40" ry="12" {...S} />
        <path d="M-22 10 C-30 -20 -6 -34 10 -30 C30 -24 30 0 18 10 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M10 -30 Q14 -42 24 -42" {...S} />
      </Feld>
      <Feld x={96} y={580} ab={3.1} titel="Nikotin" zeile="und Koffein">
        <path d="M-30 -6 L18 -6 L14 30 Q-6 40 -26 30 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M18 2 Q36 4 34 14 Q32 24 16 22" {...S} />
        <path d="M-14 -18 Q-20 -28 -12 -38 M2 -18 Q-4 -28 4 -38" {...S} stroke={F.leise} />
      </Feld>
      <Feld x={416} y={580} ab={3.8} titel="Stress" zeile="Sorgen, Albträume">
        <path d="M-34 8 C-46 8 -46 -12 -30 -14 C-30 -34 0 -40 10 -24 C28 -30 42 -12 30 8 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M2 4 L-10 22 L4 22 L-6 42" {...S} stroke={F.kupferHell} />
      </Feld>
    </Zeichnung>
  );
}
