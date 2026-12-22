import type { ReactNode } from 'react';
import { Etikett, F, Folge, Zeichnung } from './bausteine';

const STRICH = { fill: 'none', stroke: F.linie, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Kleine Sinnbilder, gezeichnet um den Punkt (0, 0). */
const ZEILEN: { zeichen: string; text: string; bild: ReactNode }[] = [
  {
    zeichen: 'G',
    text: 'erheblich gehbehindert',
    bild: <path d="M-8 -22 Q-8 -30 0 -30 Q8 -30 8 -22 L8 24" {...STRICH} />,
  },
  {
    zeichen: 'aG',
    text: 'außergewöhnlich gehbehindert',
    bild: (
      <g {...STRICH}>
        <circle cx="0" cy="4" r="20" />
        <path d="M0 -16 L0 24 M-20 4 L20 4" strokeWidth="3" />
        <path d="M-6 -16 L-6 -30 L-18 -30" />
      </g>
    ),
  },
  {
    zeichen: 'B',
    text: 'Begleitperson fährt frei mit',
    bild: (
      <g {...STRICH}>
        <circle cx="-12" cy="-16" r="9" />
        <path d="M-26 24 Q-26 0 -12 0 Q2 0 2 24" />
        <circle cx="16" cy="-10" r="8" stroke={F.kupferHell} />
        <path d="M4 24 Q4 4 16 4 Q28 4 28 24" stroke={F.kupferHell} />
      </g>
    ),
  },
  {
    zeichen: 'H',
    text: 'dauernd auf Hilfe angewiesen',
    bild: (
      <g {...STRICH}>
        <path d="M-26 10 Q-10 -4 4 8 L18 8" />
        <path d="M-26 26 L10 26 Q24 22 28 4" />
        <path d="M0 -12 Q-10 -30 -18 -18 Q-22 -8 0 2 Q22 -8 18 -18 Q10 -30 0 -12 Z" stroke={F.kupferHell} transform="translate(4 -8) scale(0.7)" />
      </g>
    ),
  },
  {
    zeichen: 'Bl',
    text: 'blind',
    bild: (
      <g {...STRICH}>
        <path d="M-28 0 Q0 -26 28 0 Q0 26 -28 0 Z" />
        <circle cx="0" cy="0" r="8" />
        <path d="M-22 24 L22 -24" stroke={F.kupferHell} strokeWidth="5" />
      </g>
    ),
  },
  {
    zeichen: 'Gl',
    text: 'gehörlos',
    bild: (
      <g {...STRICH}>
        <path d="M-12 -6 Q-12 -26 4 -26 Q20 -26 20 -8 Q20 2 10 10 Q4 16 4 22 Q2 30 -8 28" />
        <path d="M-22 24 L26 -24" stroke={F.kupferHell} strokeWidth="5" />
      </g>
    ),
  },
];

/** Sechs Merkzeichen untereinander: Buchstabe im Kreis, Bedeutung, kleines Sinnbild. */
export default function SchwerbehindertenausweisMerkzeichen() {
  return (
    <Zeichnung titel="Die wichtigsten Merkzeichen im Schwerbehindertenausweis: G für erheblich gehbehindert, aG für außergewöhnlich gehbehindert, B für Begleitperson, H für hilflos, Bl für blind und Gl für gehörlos">
      {ZEILEN.map((z, i) => {
        const y = 80 + i * 112;
        return (
          <Folge key={z.zeichen} ab={i * 0.8}>
            <circle cx={96} cy={y} r="40" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
            <Etikett x={96} y={y + 9} anker="middle">
              {z.zeichen}
            </Etikett>
            <Etikett x={160} y={y + 9}>
              {z.text}
            </Etikett>
            <g transform={`translate(640 ${y})`}>{z.bild}</g>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
