import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Was gegen das Jucken hilft, als vier Kacheln: kühlen, drücken statt kratzen, weiche Kleidung
// aus Baumwolle, kühl schlafen. In Bewegung erscheinen die Kacheln nacheinander.

const B = 300;
const H = 286;

function Kachel({ nr, titel, zusatz, children }: { nr: number; titel: string; zusatz: string; children: ReactNode }) {
  const x = 46 + (nr % 2) * 328;
  const y = 50 + Math.floor(nr / 2) * 322;
  return (
    <Folge ab={0.6 + nr * 0.9}>
      <rect x={x} y={y} width={B} height={H} rx="18" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(${x + B / 2} ${y + 110})`}>{children}</g>
      <Etikett x={x + B / 2} y={y + 226} anker="middle">
        {titel}
      </Etikett>
      <Unterzeile x={x + B / 2} y={y + 258} anker="middle">
        {zusatz}
      </Unterzeile>
    </Folge>
  );
}

const S = { fill: 'none', stroke: F.linie, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export default function JuckreizTrockeneHautLindern() {
  return (
    <Zeichnung titel="Vier Dinge, die gegen Juckreiz helfen: die Stelle kühlen mit einem feuchten Umschlag, drücken oder klopfen statt kratzen und die Nägel kurz halten, weiche Kleidung aus Baumwolle tragen, kühl schlafen.">
      <Kachel nr={0} titel="Kühlen" zusatz="feuchter Umschlag">
        {/* Unterarm mit Umschlag */}
        <path d="M-110 14 L110 -6 L110 38 L-110 50 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-46 0 L40 -8 L44 42 L-42 50 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {[-24, 0, 24].map((x) => (
          <path key={x} d={`M${x} -62 l0 34 M${x - 12} -55 l24 20 M${x + 12} -55 l-24 20`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        ))}
      </Kachel>
      <Kachel nr={1} titel="Drücken" zusatz="statt kratzen, Nägel kurz">
        {/* flache Hand drückt auf die Haut */}
        <path d="M-110 44 L110 44" {...S} />
        <path d="M-54 30 L-54 -8 Q-54 -22 -40 -22 L-36 -22 L-36 -52 Q-36 -64 -24 -64 Q-12 -64 -12 -52 L-12 -60 Q-12 -72 0 -72 Q12 -72 12 -60 L12 -54 Q12 -66 24 -66 Q36 -66 36 -54 L36 -40 Q36 -50 47 -50 Q58 -50 58 -40 L58 30 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-84 68 L-84 52 M0 72 L0 52 M84 68 L84 52" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>
      <Kachel nr={2} titel="Baumwolle" zusatz="weich, keine Wolle">
        <path d="M-34 -62 Q0 -40 34 -62 L92 -34 L72 6 L48 -6 L48 62 L-48 62 L-48 -6 L-72 6 L-92 -34 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-34 -62 Q0 -24 34 -62" {...S} />
      </Kachel>
      <Kachel nr={3} titel="Kühl schlafen" zusatz="Raumluft nicht zu trocken">
        <path d="M-10 -66 A58 58 0 1 0 52 30 A46 46 0 1 1 -10 -66 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M44 -58 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5 Z" fill={F.linie} />
        <path d="M78 -12 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" fill={F.leise} />
      </Kachel>
    </Zeichnung>
  );
}
