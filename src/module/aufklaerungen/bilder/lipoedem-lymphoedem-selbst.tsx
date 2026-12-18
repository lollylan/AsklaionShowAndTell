import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Was Betroffene bei Lipödem und Lymphödem selbst tun können. */
export default function LipoedemLymphoedemSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: die Kompressionsstrümpfe jeden Tag tragen, morgens anziehen; viel bewegen, am besten im Wasser; die Haut täglich eincremen und kleine Wunden versorgen; ein gesundes Gewicht halten">
      {/* Strumpf */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Strümpfe tragen" unterzeile="jeden Tag, morgens an">
        <path d="M-26 -80 L26 -80 L22 0 C22 24 30 34 54 40 C70 44 72 66 54 68 L-14 68 C-28 68 -30 54 -28 40 L-30 0 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-27 -64 L25 -64 M-28 -44 L24 -44 M-29 -24 L23 -24 M-30 -4 L22 -4" stroke={F.petrol} strokeWidth="4" />
      </Kachel>

      {/* Schwimmen: Kopf und Arm über Wellen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Bewegen" unterzeile="am besten im Wasser">
        <circle cx="-20" cy="-22" r="20" {...KONTUR} fill={F.petrol} />
        <path d="M6 -10 C24 -52 56 -60 74 -36" {...KONTUR} strokeWidth="6" />
        <path d="M-80 10 Q-60 -4 -40 10 Q-20 24 0 10 Q20 -4 40 10 Q60 24 80 10" fill="none" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
        <path d="M-80 40 Q-60 26 -40 40 Q-20 54 0 40 Q20 26 40 40 Q60 54 80 40" fill="none" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
      </Kachel>

      {/* Creme: Tube */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Haut pflegen" unterzeile="täglich eincremen">
        <g transform="rotate(-25)">
          <path d="M-70 -24 L30 -30 L30 30 L-70 24 Q-78 0 -70 -24 Z" {...KONTUR} fill={F.petrolHell} />
          <rect x="30" y="-16" width="22" height="32" rx="4" fill={F.leise} stroke={F.linie} strokeWidth="3" />
          <path d="M-70 -24 L-70 24" stroke={F.linie} strokeWidth="4" />
        </g>
        <path d="M58 -50 C50 -40 50 -30 60 -26 C70 -30 70 -40 62 -50 Z" fill={F.creme} stroke={F.linie} strokeWidth="2.5" />
      </Kachel>

      {/* Gewicht: Waage */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Gewicht" unterzeile="gesund halten">
        <rect x="-70" y="-50" width="140" height="110" rx="20" {...KONTUR} fill={F.petrol} />
        <path d="M-40 -14 A40 40 0 0 1 40 -14" fill="none" stroke={F.leise} strokeWidth="4" strokeDasharray="4 8" />
        <path d="M0 -6 L14 -34" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="-6" r="6" fill={F.linie} />
        <rect x="-40" y="22" width="80" height="18" rx="6" fill={F.petrolHell} />
      </Kachel>
    </Zeichnung>
  );
}
