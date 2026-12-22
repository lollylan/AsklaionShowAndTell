import type { ReactNode } from 'react';
import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung } from './bausteine';

// Basispflege in drei Schritten: kurz und lauwarm duschen, sanft abtupfen, gleich eincremen.
// In Bewegung erscheinen die Schritte nacheinander, unter der Dusche fällt das Wasser.

const MITTEN = [150, 330, 510];

function Schritt({ nr, titel, zusatz, children }: { nr: number; titel: string; zusatz: string; children: ReactNode }) {
  const y = MITTEN[nr];
  return (
    <Folge ab={0.6 + nr * 1.3}>
      <circle cx="140" cy={y} r="74" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(140 ${y})`}>{children}</g>
      <Etikett x={250} y={y - 6}>
        {titel}
      </Etikett>
      <Unterzeile x={250} y={y + 28}>
        {zusatz}
      </Unterzeile>
    </Folge>
  );
}

const S = { fill: 'none', stroke: F.linie, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const STRAHLEN = [-24, -8, 8, 24];

export default function JuckreizTrockeneHautPflege() {
  return (
    <Zeichnung titel="Basispflege bei trockener Haut in drei Schritten: kurz und lauwarm duschen mit mildem Waschmittel ohne Seife, die Haut sanft abtupfen statt rubbeln, gleich danach eincremen mit Harnstoff oder Glycerin. Mindestens einmal am Tag eincremen.">
      <Schritt nr={0} titel="Kurz, lauwarm duschen" zusatz="mildes Waschmittel ohne Seife">
        <path d="M-40 -44 L-10 -44 Q6 -44 6 -30" {...S} />
        <path d="M-22 -22 Q6 -40 34 -22 Z" fill={F.linie} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {STRAHLEN.map((x, i) => (
          <g key={x}>
            <path d={`M${x * 0.7 + 6} -10 L${x + 6} 48`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="8 10" />
            <Fluss d={`M${x * 0.7 + 6} -10 L${x + 6} 48`} breite={6} dauer={0.9} ab={0.6 + i * 0.15} />
          </g>
        ))}
      </Schritt>
      <Schritt nr={1} titel="Sanft abtupfen" zusatz="nicht rubbeln">
        <rect x="-38" y="-40" width="76" height="84" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M-38 -18 L38 -18 M-38 22 L38 22" stroke={F.petrolHell} strokeWidth="5" />
        <path d="M-38 34 L38 34" stroke={F.leise} strokeWidth="3" strokeDasharray="4 6" />
      </Schritt>
      <Schritt nr={2} titel="Gleich eincremen" zusatz="mit Harnstoff oder Glycerin">
        <g transform="rotate(-28)">
          <path d="M-22 -44 L22 -44 L16 22 L-16 22 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
          <rect x="-12" y="22" width="24" height="14" rx="3" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
          <path d="M-22 -44 L22 -44" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        </g>
        <path d="M22 34 q10 -8 18 2 q8 10 -6 12 q-14 2 -12 -14 Z" fill={F.kupferHell} />
      </Schritt>

      <path d="M60 612 L660 612" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={664} anker="middle" farbe={F.kupferHell}>
        Jeden Tag, mindestens einmal
      </Etikett>
    </Zeichnung>
  );
}
