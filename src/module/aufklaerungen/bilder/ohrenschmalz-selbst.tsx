import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Hoergeraet, Oelflasche, Oeltropfen, Wattestaebchen } from './ohrenschmalz-teile';

/** Ohrenpflege: kein Wattestäbchen (hervorgehoben), nur außen reinigen, gelegentlich Olivenöl, mit Hörgerät kontrollieren lassen. */
export default function OhrenschmalzSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben keine Wattestäbchen und keine Haarnadeln im Ohr; nur die Ohrmuschel außen mit dem Waschlappen reinigen; gelegentlich ein paar Tropfen Olivenöl; mit Hörgerät die Ohren regelmäßig kontrollieren lassen">
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="kein Wattestäbchen" unterzeile="auch keine Haarnadel">
        <g transform="rotate(-30)">
          <Wattestaebchen x={110} y={0} />
        </g>
        <Verboten />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="nur außen reinigen" unterzeile="mit dem Waschlappen">
        {/* Ohrmuschel */}
        <path d="M-50 40 C-80 10 -70 -60 -20 -66 C30 -70 50 -30 36 0 C26 20 6 20 4 40 C2 60 -24 66 -40 56" {...KONTUR} fill={F.petrolHell} />
        <path d="M-30 -30 C-10 -46 20 -36 14 -10 C10 4 -6 4 -10 18" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        {/* Waschlappen */}
        <g transform="translate(56 24) rotate(15)">
          <rect x="-30" y="-36" width="60" height="72" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <path d="M-30 -14 L30 -14 M-30 6 L30 6 M-30 26 L30 26" stroke={F.leise} strokeWidth="2" />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Olivenöl" unterzeile="gelegentlich ein paar Tropfen">
        <g transform="translate(-30 4)">
          <Oelflasche />
        </g>
        <Oeltropfen x={54} y={-20} />
        <Oeltropfen x={54} y={24} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="mit Hörgerät" unterzeile="Ohren kontrollieren lassen">
        <g transform="scale(1.2)">
          <Hoergeraet />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
