import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

const STRICH = { fill: 'none', stroke: F.linie, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Sinnbilder, gezeichnet um den Punkt (0, 0), etwa 120 breit und 100 hoch. */
const KACHELN: { titel: string; unter: string; bild: ReactNode }[] = [
  {
    titel: 'Lärm',
    unter: 'Schwerhörigkeit',
    bild: (
      <g {...STRICH}>
        <path d="M-6 -14 Q-6 -44 18 -44 Q42 -44 42 -16 Q42 0 28 12 Q18 20 18 30 Q14 44 0 40" fill={F.creme} />
        <path d="M-34 -22 Q-46 0 -34 22" stroke={F.kupferHell} />
        <path d="M-52 -34 Q-70 0 -52 34" stroke={F.kupferHell} />
      </g>
    ),
  },
  {
    titel: 'Staub, Asbest',
    unter: 'Lunge',
    bild: (
      <g {...STRICH}>
        <path d="M0 -46 L0 -16 M0 -16 L-12 -4 M0 -16 L12 -4" />
        <path d="M-12 -24 Q-48 -20 -50 26 Q-50 42 -30 38 Q-12 34 -12 16 Z" fill={F.petrolHell} />
        <path d="M12 -24 Q48 -20 50 26 Q50 42 30 38 Q12 34 12 16 Z" fill={F.petrolHell} />
        <g fill={F.kupfer} stroke="none">
          <circle cx="-30" cy="6" r="5" />
          <circle cx="-26" cy="24" r="4" />
          <circle cx="30" cy="2" r="5" />
          <circle cx="34" cy="22" r="4" />
        </g>
      </g>
    ),
  },
  {
    titel: 'Nässe, Chemie',
    unter: 'Haut der Hände',
    bild: (
      <g {...STRICH}>
        <path
          d="M-30 44 L-30 -6 Q-30 -16 -22 -16 Q-14 -16 -14 -6 L-14 -34 Q-14 -44 -6 -44 Q2 -44 2 -34 L2 -40 Q2 -50 10 -50 Q18 -50 18 -40 L18 -32 Q18 -42 26 -42 Q34 -42 34 -32 L34 44 Z"
          fill={F.creme}
        />
        <g fill={F.kupfer} stroke="none">
          <circle cx="-8" cy="6" r="6" />
          <circle cx="14" cy="-4" r="5" />
          <circle cx="10" cy="24" r="6" />
        </g>
      </g>
    ),
  },
  {
    titel: 'Sonne',
    unter: 'heller Hautkrebs',
    bild: (
      <g {...STRICH}>
        <circle cx="0" cy="0" r="22" fill={F.kupferHell} />
        <path
          d="M0 -34 L0 -48 M0 34 L0 48 M-34 0 L-48 0 M34 0 L48 0 M-24 -24 L-34 -34 M24 -24 L34 -34 M-24 24 L-34 34 M24 24 L34 34"
          stroke={F.kupferHell}
        />
      </g>
    ),
  },
];

/** Vier Beispiele für Berufskrankheiten: Lärm, Staub, Feuchtarbeit, Sonne. */
export default function ArbeitsunfallBerufskrankheit() {
  return (
    <Zeichnung titel="Vier Beispiele für Berufskrankheiten: Schwerhörigkeit durch Lärm, Lungenkrankheiten durch Staub oder Asbest, Hautkrankheiten der Hände durch Nässe und Chemikalien, heller Hautkrebs durch Sonne">
      <Etikett x={50} y={64}>
        Über Jahre bei der Arbeit
      </Etikett>
      {KACHELN.map((k, i) => {
        const x = 50 + (i % 2) * 325;
        const y = 96 + Math.floor(i / 2) * 300;
        return (
          <Folge key={k.titel} ab={i * 0.9}>
            <rect x={x} y={y} width={295} height={270} rx="18" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
            <g transform={`translate(${x + 147} ${y + 96})`}>{k.bild}</g>
            <Etikett x={x + 147} y={y + 204} anker="middle">
              {k.titel}
            </Etikett>
            <Unterzeile x={x + 147} y={y + 238} anker="middle">
              {k.unter}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
