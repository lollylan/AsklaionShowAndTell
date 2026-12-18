import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Hygiene gegen die erneute Ansteckung. */
export default function MadenwuermerSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: Hände waschen nach der Toilette und vor dem Essen; Fingernägel kurz schneiden; morgens den Po waschen und den Schlafanzug täglich wechseln; hervorgehoben: Wäsche heiß waschen, mindestens 60 Grad">
      {/* Hände waschen: Hand mit Wassertropfen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Hände waschen" unterzeile="vor Essen, nach Toilette">
        <path d="M-50 60 L-50 -10 Q-50 -22 -38 -22 Q-26 -22 -26 -10 L-26 -50 Q-26 -62 -14 -62 Q-2 -62 -2 -50 L-2 -60 Q-2 -72 10 -72 Q22 -72 22 -60 L22 -48 Q22 -60 34 -60 Q46 -60 46 -48 L46 30 Q46 60 20 60 Z" {...KONTUR} fill={F.petrolHell} />
        {[
          [-74, -40],
          [70, -20],
          [74, 30],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y - 12} C${x} ${y - 12} ${x - 9} ${y} ${x - 9} ${y + 4} A9 9 0 0 0 ${x + 9} ${y + 4} C${x + 9} ${y} ${x} ${y - 12} ${x} ${y - 12} Z`} fill={F.petrol} stroke={F.linie} strokeWidth="2.5" />
        ))}
      </Kachel>

      {/* Nägel kurz: Nagelschere */}
      <Kachel spalte={1} zeile={0} ab={1.2} etikett="Nägel kurz" unterzeile="nicht kratzen">
        <circle cx="-50" cy="-34" r="20" {...KONTUR} />
        <circle cx="-50" cy="34" r="20" {...KONTUR} />
        <path d="M-34 -22 L76 20 M-34 22 L76 -20" {...KONTUR} strokeWidth="6" />
        <circle cx="10" cy="0" r="5" fill={F.linie} />
      </Kachel>

      {/* morgens waschen: Schlafanzug */}
      <Kachel spalte={0} zeile={1} ab={1.8} etikett="morgens Po waschen" unterzeile="Schlafanzug täglich neu">
        <path d="M-40 -70 L-84 -40 L-66 -8 L-44 -20 L-44 64 L44 64 L44 -20 L66 -8 L84 -40 L40 -70 Q0 -50 -40 -70 Z" {...KONTUR} fill={F.petrol} />
        <path d="M0 -56 L0 64" stroke={F.linie} strokeWidth="3" />
        <circle cx="10" cy="-20" r="4" fill={F.linie} />
        <circle cx="10" cy="12" r="4" fill={F.linie} />
        <circle cx="10" cy="44" r="4" fill={F.linie} />
      </Kachel>

      {/* Wäsche heiß: Waschmaschine mit 60 */}
      <Kachel spalte={1} zeile={1} ab={2.4} warnung etikett="Wäsche heiß" unterzeile="mindestens 60 Grad">
        <rect x="-70" y="-78" width="140" height="150" rx="12" {...KONTUR} fill={F.petrolDunkel} />
        <path d="M-70 -46 L70 -46" stroke={F.linie} strokeWidth="3" />
        <circle cx="40" cy="-62" r="7" fill={F.kupfer} />
        <circle cx="0" cy="12" r="44" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <text x="0" y="24" textAnchor="middle" fontSize="34" fontWeight="700" fill={F.kupferHell}>
          60°
        </text>
      </Kachel>
    </Zeichnung>
  );
}
