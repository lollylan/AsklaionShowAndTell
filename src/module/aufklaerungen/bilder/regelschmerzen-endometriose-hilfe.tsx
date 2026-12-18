import { Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Blister, Gehen, Kapsel, Waermflasche } from './kinder-mann-frau-teile';

/** Was bei Regelschmerzen hilft: Wärme, Bewegung, Schmerzmittel früh, Pille. */
export default function RegelschmerzenEndometrioseHilfe() {
  return (
    <Zeichnung titel="Vier Kacheln, was bei Regelschmerzen hilft: Wärme auf dem Bauch, Bewegung, Schmerzmittel wie Ibuprofen früh nehmen und die Pille, die die Regel leichter macht">
      <Kachel spalte={0} zeile={0} ab={0.2} etikett="Wärme" unterzeile="auf den Bauch">
        <g transform="translate(0 10)">
          <Waermflasche />
        </g>
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={0.9} etikett="Bewegung" unterzeile="Sport, Spaziergang">
        <g transform="translate(0 4)">
          <Gehen />
        </g>
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={1.6} etikett="Schmerzmittel" unterzeile="früh nehmen">
        <Kapsel />
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={2.3} etikett="Pille" unterzeile="macht die Regel leichter">
        <Blister />
      </Kachel>
    </Zeichnung>
  );
}
