import { Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Blister, Herz, Kapsel, Laparoskop } from './kinder-mann-frau-teile';

/** Behandlung der Endometriose: Hormone, Schmerzen lindern, Operation, Kinderwunsch. */
export default function RegelschmerzenEndometrioseBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln zur Behandlung der Endometriose: Hormone ohne Pause, Schmerzmittel mit Wärme und Bewegung, eine Operation per Bauchspiegelung und bei Kinderwunsch ein Kinderwunschzentrum">
      <Kachel spalte={0} zeile={0} ab={0.2} etikett="Hormone" unterzeile="ohne Pause">
        <Blister />
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={0.9} etikett="Schmerzmittel" unterzeile="dazu Wärme, Bewegung">
        <Kapsel />
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={1.6} etikett="Operation" unterzeile="Bauchspiegelung">
        <Laparoskop />
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={2.3} etikett="Kinderwunsch" unterzeile="eigenes Zentrum hilft">
        <Herz />
      </Kachel>
    </Zeichnung>
  );
}
