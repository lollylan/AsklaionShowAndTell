import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Fußabdruck um (0, 0), etwa 40 breit und 90 hoch, Zehen oben. */
function Fussabdruck() {
  return (
    <g fill={F.petrolHell} stroke={F.linie} strokeWidth="3">
      <path d="M-14 -24 C-22 6 -20 30 -12 42 C-4 52 12 50 14 36 C16 20 14 0 18 -20 C22 -40 -8 -48 -14 -24 Z" />
      <circle cx="-14" cy="-38" r="6" />
      <circle cx="-2" cy="-44" r="5" />
      <circle cx="9" cy="-43" r="4.5" />
      <circle cx="18" cy="-37" r="4" />
    </g>
  );
}

/** Vorbeugen gegen neue Gerinnsel: Bewegung, Thrombosespritze, Kompression, auf Reisen. */
export default function LungenembolieVorbeugen() {
  return (
    <Zeichnung titel="Vier Kacheln zum Vorbeugen: sich so bald wie möglich bewegen; nach Operation oder Gips die Thrombosespritze; Kompressionsstrümpfe, wenn verordnet; auf Reisen aufstehen und genug trinken">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Bewegen" unterzeile="so bald wie möglich">
        <g transform="translate(-30 18) rotate(-10)">
          <Fussabdruck />
        </g>
        <g transform="translate(30 -20) rotate(10)">
          <Fussabdruck />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Thrombosespritze" unterzeile="nach OP oder Gips">
        <g transform="rotate(-30)">
          <rect x="-50" y="-16" width="86" height="32" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
          <rect x="-4" y="-12" width="38" height="24" fill={F.kupferHell} />
          <path d="M-30 -16 L-30 -4 M-16 -16 L-16 -4 M-2 -16 L-2 -4 M12 -16 L12 -4" stroke={F.linie} strokeWidth="2" />
          <path d="M-50 0 L-74 0 M-74 -16 L-74 16" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
          <path d="M36 0 L80 0" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Kompression" unterzeile="wenn verordnet">
        <path d="M-26 -80 L26 -80 L22 0 C22 24 30 34 54 40 C70 44 72 66 54 68 L-14 68 C-28 68 -30 54 -28 40 L-30 0 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-27 -64 L25 -64 M-28 -44 L24 -44 M-29 -24 L23 -24 M-30 -4 L22 -4" stroke={F.petrol} strokeWidth="4" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Auf Reisen" unterzeile="aufstehen, trinken">
        <path d="M-60 -60 L-20 -60 L-26 60 L-54 60 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-58 -20 L-22 -20 L-26 60 L-54 60 Z" fill={F.petrolHell} />
        <path d="M-60 -60 L-20 -60 L-26 60 L-54 60 Z" {...KONTUR} />
        <g transform="translate(36 0)">
          <circle cx="0" cy="-50" r="16" {...KONTUR} fill={F.petrol} />
          <path d="M0 -32 L0 14 M0 14 L-16 62 M0 14 L16 62 M-26 -12 L0 -22 L26 -12" {...KONTUR} />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
