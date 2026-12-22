import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Mögliche Ursachen von Juckreiz im Alter als Kacheln: oben groß die trockene Haut als sehr häufige,
// darunter sechs weitere, die abgeklärt werden. In Bewegung erscheinen die Kacheln nacheinander.

const SPALTEN = [50, 380];
const ZEILEN = [232, 388, 544];
const B = 290;
const H = 136;

function Kachel({ nr, name, children }: { nr: number; name: string; children: ReactNode }) {
  const x = SPALTEN[nr % 2];
  const y = ZEILEN[Math.floor(nr / 2)];
  return (
    <Folge ab={0.8 + nr * 0.5}>
      <rect x={x} y={y} width={B} height={H} rx="16" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(${x + B / 2} ${y + 50})`}>{children}</g>
      <Etikett x={x + B / 2} y={y + 116} anker="middle">
        {name}
      </Etikett>
    </Folge>
  );
}

const S = { fill: 'none', stroke: F.linie, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export default function JuckreizTrockeneHautUrsachen() {
  return (
    <Zeichnung titel="Ursachen von Juckreiz im Alter: sehr häufig trockene Haut. Abgeklärt werden außerdem Hautkrankheiten, Niere, Leber und Galle, Zucker und Schilddrüse, Eisenmangel und Medikamente.">
      <rect x="50" y="56" width="620" height="140" rx="16" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
      <g transform="translate(130 126)">
        <rect x="-44" y="-34" width="88" height="68" rx="10" fill={F.petrolHell} />
        <path d="M-44 -6 L-14 -12 L4 4 L44 -4 M-14 -12 L-20 -34 M4 4 L-2 34 M18 0 L26 -34" {...S} stroke={F.tief} strokeWidth="3" />
      </g>
      <Etikett x={210} y={116} farbe={F.kupferHell}>
        Trockene Haut
      </Etikett>
      <Unterzeile x={210} y={150}>
        im Alter sehr häufig
      </Unterzeile>

      <Kachel nr={0} name="Hautkrankheiten">
        <circle r="32" fill={F.petrolHell} />
        {[
          [-12, -10],
          [10, -14],
          [2, 6],
          [-16, 12],
          [16, 12],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill={F.kupfer} />
        ))}
      </Kachel>
      <Kachel nr={1} name="Niere">
        <path d="M-6 -32 C-34 -32 -34 32 -6 32 C10 32 6 12 -2 0 C6 -12 10 -32 -6 -32 Z" {...S} fill={F.petrolHell} />
        <path d="M2 0 C16 0 20 14 20 34" {...S} />
      </Kachel>
      <Kachel nr={2} name="Leber und Galle">
        <path d="M-46 -8 C-46 -30 -10 -32 30 -26 C48 -22 50 -6 40 2 C20 16 -10 10 -30 26 C-42 30 -46 12 -46 -8 Z" {...S} fill={F.petrolHell} />
        <ellipse cx="6" cy="16" rx="9" ry="13" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      </Kachel>
      <Kachel nr={3} name="Zucker, Schilddrüse">
        <path d="M-52 -4 C-66 -30 -34 -36 -30 -8 C-28 6 -30 22 -40 26 C-54 28 -56 8 -52 -4 Z" {...S} fill={F.petrolHell} />
        <path d="M-8 -4 C6 -30 -26 -36 -30 -8" {...S} fill={F.petrolHell} />
        <path d="M-30 -8 C-32 6 -30 22 -20 26 C-6 28 -4 8 -8 -4" {...S} fill={F.petrolHell} />
        <rect x="18" y="-22" width="40" height="40" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M18 -8 L58 -8 M32 -22 L32 18" stroke={F.leise} strokeWidth="2" />
      </Kachel>
      <Kachel nr={4} name="Eisenmangel">
        <path d="M0 -36 C26 -4 24 30 0 30 C-24 30 -26 -4 0 -36 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-8 8 C-8 16 -2 20 4 20" {...S} strokeWidth="3" />
      </Kachel>
      <Kachel nr={5} name="Medikamente">
        <g transform="rotate(-24)">
          <rect x="-44" y="-19" width="88" height="38" rx="19" fill={F.linie} />
          <path d="M0 -15 L-25 -15 A15 15 0 0 0 -25 15 L0 15 Z" fill={F.kupferHell} />
          <path d="M0 -15 L25 -15 A15 15 0 0 1 25 15 L0 15 Z" fill={F.petrolHell} />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
