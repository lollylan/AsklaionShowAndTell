import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Hilfen bei Autismus; dass Medikamente nur Begleitprobleme behandeln, ist hervorgehoben. */
export default function AutismusHilfen() {
  return (
    <Zeichnung titel="Vier Kacheln: Förderung mit Frühförderung und Autismustherapie; Therapien wie Ergotherapie, Logopädie und Verhaltenstherapie; hervorgehoben: Medikamente nur bei Begleitproblemen; Anträge wie Schwerbehindertenausweis und Pflegegrad">
      {/* Förderung: Bauklötze */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Förderung" unterzeile="Frühförderung, Therapie">
        <rect x="-70" y="10" width="56" height="56" rx="6" {...KONTUR} fill={F.petrol} />
        <rect x="-8" y="10" width="56" height="56" rx="6" {...KONTUR} fill={F.petrolHell} />
        <rect x="-40" y="-52" width="56" height="56" rx="6" {...KONTUR} fill={F.kupferHell} />
        <path d="M58 -40 l6 12 l13 2 l-10 9 l3 13 l-12 -6 l-12 6 l3 -13 l-10 -9 l13 -2 Z" fill={F.linie} />
      </Kachel>

      {/* Therapien: Sprechblase und Hand */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Therapien" unterzeile="Ergo, Logo, Verhalten">
        <path d="M-74 -60 L6 -60 Q16 -60 16 -50 L16 -10 Q16 0 6 0 L-40 0 L-58 18 L-54 0 L-74 0 Q-84 0 -84 -10 L-84 -50 Q-84 -60 -74 -60 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-64 -40 L-6 -40 M-64 -22 L-24 -22" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <path d="M30 64 L30 4 Q30 -6 40 -6 Q50 -6 50 4 L50 30 M50 10 Q50 0 60 0 Q70 0 70 10 L70 30 M70 16 Q70 6 80 8 Q88 10 88 20 L88 48 Q88 70 66 72 L46 72 Q36 72 30 64 Z" {...KONTUR} fill={F.petrolHell} />
      </Kachel>

      {/* Medikamente: Tablette und Mond, nur für Begleitprobleme */}
      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Medikamente" unterzeile="nur bei Begleitproblemen">
        <g transform="translate(-30 10) rotate(-35)">
          <rect x="-46" y="-21" width="92" height="42" rx="21" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
          <rect x="0" y="-21" width="46" height="42" rx="21" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
          <rect x="0" y="-19" width="20" height="38" fill={F.kupferHell} />
          <line x1="0" y1="-21" x2="0" y2="21" stroke={F.linie} strokeWidth="4" />
        </g>
        <path d="M58 -64 A34 34 0 1 0 84 -10 A26 26 0 1 1 58 -64 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      </Kachel>

      {/* Anträge: Ausweis */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Anträge" unterzeile="Ausweis, Pflegegrad">
        <rect x="-84" y="-48" width="168" height="108" rx="12" {...KONTUR} fill={F.petrol} />
        <rect x="-68" y="-30" width="48" height="60" rx="6" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
        <circle cx="-44" cy="-10" r="11" fill={F.leise} />
        <path d="M-62 26 Q-44 6 -26 26" fill={F.leise} />
        <path d="M-6 -22 L64 -22 M-6 -2 L64 -2 M-6 18 L40 18" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <rect x="-6" y="34" width="70" height="14" rx="4" fill={F.kupferHell} />
      </Kachel>
    </Zeichnung>
  );
}
