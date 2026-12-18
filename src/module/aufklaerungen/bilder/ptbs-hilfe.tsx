import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Praxis } from './seele-weitere-teile';

/** Wo es Hilfe bei PTBS gibt; die Traumaambulanz nach Gewalt ist hervorgehoben. */
export default function PtbsHilfe() {
  return (
    <Zeichnung titel="Vier Kacheln: die Hausarztpraxis hört zu und überweist; die Nummer 116117 vermittelt einen Psychotherapieplatz; hervorgehoben: die Traumaambulanz hilft nach Gewalt schnell; für Geflüchtete gibt es psychosoziale Zentren">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Hausarztpraxis" unterzeile="zuhören, überweisen">
        <g transform="scale(2)">
          <Praxis />
        </g>
      </Kachel>

      {/* Telefon */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="116117" unterzeile="Psychotherapieplatz">
        <path d="M-60 -50 Q-74 -36 -62 -6 Q-40 44 10 64 Q36 72 50 56 L62 42 Q68 34 58 26 L30 8 Q22 4 14 12 L4 22 Q-20 10 -34 -16 L-24 -26 Q-16 -34 -22 -42 L-40 -66 Q-48 -74 -56 -66 Z" {...KONTUR} fill={F.petrol} />
        <path d="M20 -50 Q50 -48 58 -18 M26 -72 Q74 -68 82 -22" fill="none" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      {/* Traumaambulanz: Haus mit Herz, hervorgehoben */}
      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Traumaambulanz" unterzeile="nach Gewalt, schnell">
        <path d="M-74 -14 L0 -70 L74 -14 L74 66 L-74 66 Z" {...KONTUR} fill={F.petrol} />
        <path d="M0 46 C-34 24 -46 6 -38 -12 C-32 -26 -10 -26 0 -10 C10 -26 32 -26 38 -12 C46 6 34 24 0 46 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* Für Geflüchtete: Weltkugel */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Für Geflüchtete" unterzeile="psychosoziale Zentren">
        <circle cx="0" cy="0" r="66" {...KONTUR} fill={F.petrol} />
        <ellipse cx="0" cy="0" rx="28" ry="66" fill="none" stroke={F.leise} strokeWidth="3" />
        <path d="M-66 0 L66 0 M-58 -32 L58 -32 M-58 32 L58 32" stroke={F.leise} strokeWidth="3" />
      </Kachel>
    </Zeichnung>
  );
}
