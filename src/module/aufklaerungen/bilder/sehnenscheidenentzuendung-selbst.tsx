import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Glied } from './hand-herz-teile';
import { Kachel } from './kacheln-teile';
import { Kuehlbeutel } from './meniskusschaden-selbst';

/** Was bei der Sehnenscheidenentzündung am Handgelenk selbst hilft. */
export default function SehnenscheidenentzuendungSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: das Kind mit flachen Händen wie mit einer Schaufel heben, die Daumen liegen an; mit der ganzen Hand greifen und Pausen machen; bei frischem Schmerz kühlen; die Belastung langsam steigern">
      {/* Kind liegt auf zwei flachen Händen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="flach heben" unterzeile="Daumen liegen an">
        <circle cx="-48" cy="-22" r="24" {...KONTUR} fill={F.creme} />
        <rect x="-26" y="-40" width="100" height="44" rx="22" {...KONTUR} fill={F.petrol} />
        <Glied d="M-84 30 L-14 22" breite={20} />
        <Glied d="M84 30 L14 22" breite={20} />
      </Kachel>

      {/* ganze Hand um einen dicken Griff */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="ganze Hand nutzen" unterzeile="Seite wechseln, Pausen">
        <rect x="-22" y="-76" width="44" height="140" rx="20" {...KONTUR} fill={F.leise} />
        <Glied d="M-50 -34 H44 M-50 -8 H44 M-50 18 H44 M-50 44 H40" breite={16} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="kühlen" unterzeile="bei frischem Schmerz">
        <Kuehlbeutel />
      </Kachel>

      {/* Stufen nach oben */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="langsam steigern" unterzeile="bei weniger Schmerz">
        <rect x="-70" y="24" width="36" height="34" rx="4" {...KONTUR} fill={F.petrolHell} />
        <rect x="-18" y="-6" width="36" height="64" rx="4" {...KONTUR} fill={F.petrolHell} />
        <rect x="34" y="-36" width="36" height="94" rx="4" {...KONTUR} fill={F.petrolHell} />
        <Pfeil d="M-66 -10 Q-10 -30 40 -66" farbe={F.kupferHell} breite={5} />
      </Kachel>
    </Zeichnung>
  );
}
