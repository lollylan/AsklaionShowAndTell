import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Fahrrad } from './meniskusschaden-selbst';

/** Was beim Morton-Neurom selbst hilft. */
export default function MortonNeuromSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: weite Schuhe, in denen sich die Zehen frei bewegen; keine hohen Absätze und keine spitzen Schuhe; bei Schmerzen den Schuh ausziehen und den Vorfuß kneten; lieber Rad fahren und schwimmen als laufen und springen">
      {/* Schuhspitze von oben mit fünf Zehen, die Platz haben */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="weite Schuhe" unterzeile="Zehen haben Platz">
        <path d="M-70 66 V-10 Q-70 -76 0 -76 Q70 -76 70 -10 V66" {...KONTUR} fill={F.petrol} />
        {[-44, -22, 0, 22, 44].map((x, i) => (
          <ellipse key={x} cx={x} cy={-30 + Math.abs(i - 1) * 7} rx="9" ry="14" fill={F.creme} />
        ))}
      </Kachel>

      {/* Schuh mit hohem Absatz, durchgestrichen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="keine hohen Absätze" unterzeile="keine spitzen Schuhe">
        <path d="M-50 -16 L-46 48" {...KONTUR} strokeWidth="7" />
        <path d="M-58 -42 Q-40 -4 0 14 L46 30 Q68 36 68 48 L8 48 Q-16 24 -44 12 Q-58 -8 -58 -42 Z" {...KONTUR} fill={F.petrolHell} />
        <Verboten r={74} />
      </Kachel>

      {/* Fußsohle mit Knetbewegung am Vorfuß */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Schuh aus, kneten" unterzeile="kurz kühlen">
        <path d="M-10 66 Q-40 60 -34 14 Q-50 -30 -30 -62 Q-6 -84 22 -60 Q44 -30 30 14 Q34 60 -10 66 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-28 -24 Q-14 -36 0 -24 Q14 -12 28 -24" fill="none" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" />
        <path d="M-24 -2 Q-12 -14 0 -2 Q12 10 24 -2" fill="none" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Rad statt Laufen" unterzeile="schont den Vorfuß">
        <Fahrrad />
      </Kachel>
    </Zeichnung>
  );
}
