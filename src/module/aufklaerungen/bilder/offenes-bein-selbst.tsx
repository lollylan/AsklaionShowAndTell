import type { ReactNode } from 'react';
import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { StrumpfBein } from './kompression';

// Was Betroffene selbst tun können, als vier Kacheln: täglich gehen, im Sitzen mit den Füßen
// wippen, die Beine hochlagern, nach der Heilung Kompressionsstrümpfe auf Dauer.
// In Bewegung erscheinen die Kacheln nacheinander, der Fuß wippt.

const B = 300;
const H = 286;

function Kachel({ nr, titel, zusatz, children }: { nr: number; titel: string; zusatz: string; children: ReactNode }) {
  const x = 46 + (nr % 2) * 328;
  const y = 50 + Math.floor(nr / 2) * 322;
  return (
    <Folge ab={0.6 + nr * 0.9}>
      <rect x={x} y={y} width={B} height={H} rx="18" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(${x + B / 2} ${y + 106})`}>{children}</g>
      <Etikett x={x + B / 2} y={y + 226} anker="middle">
        {titel}
      </Etikett>
      <Unterzeile x={x + B / 2} y={y + 258} anker="middle">
        {zusatz}
      </Unterzeile>
    </Folge>
  );
}

const GLIED = { fill: 'none', stroke: F.creme, strokeWidth: 12, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export default function OffenesBeinSelbst() {
  return (
    <Zeichnung titel="Vier Dinge, die Sie selbst tun können: jeden Tag gehen, im Sitzen mit den Füßen wippen und kreisen, die Beine zwischendurch hochlagern und nach der Heilung Kompressionsstrümpfe auf Dauer tragen.">
      <Kachel nr={0} titel="Jeden Tag gehen" zusatz="pumpt das Blut nach oben">
        <circle cx="4" cy="-66" r="17" fill={F.creme} />
        <path d="M2 -42 L-4 14 M-4 14 L-34 70 M-4 14 L26 36 L34 74 M0 -30 L-34 -4 M0 -30 L34 -10 L50 -22" {...GLIED} />
        <path d="M-80 82 L80 82" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>
      <Kachel nr={1} titel="Füße wippen" zusatz="im Sitzen, immer wieder">
        <path d="M-70 -70 L-70 30" {...GLIED} strokeWidth={30} stroke={F.petrolHell} />
        <g className="offenes-bein-selbst-fuss">
          <path d="M-70 30 L30 44" {...GLIED} strokeWidth={26} />
        </g>
        <path d="M-110 66 L110 66" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Pfeil d="M62 20 C74 -4 70 -34 50 -52" farbe={F.linie} breite={5} />
        <Pfeil d="M50 -52 C70 -34 74 -4 62 20" farbe={F.linie} breite={5} />
      </Kachel>
      <Kachel nr={2} titel="Beine hochlagern" zusatz="bei Venenschwäche">
        <circle cx="-104" cy="34" r="17" fill={F.creme} />
        <path d="M-78 44 L-10 44 L60 -10 L112 -18" {...GLIED} />
        <path d="M0 62 L110 62 L110 2 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-130 66 L124 66" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>
      <Kachel nr={3} titel="Strümpfe auf Dauer" zusatz="sonst kommt es oft wieder">
        <g transform="translate(-95 -120) scale(0.28)">
          <StrumpfBein id="offenes-bein-selbst" ab={190} rand />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
