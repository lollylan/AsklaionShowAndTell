import { Unterzeile, Zeichnung } from './bausteine';
import { Stufenliste } from './haut-ausschlag-teile';

/** Behandlung der Akne inversa in Stufen, von der Lösung zum Auftragen bis zur Operation. */
export default function AcneInversaBehandlung() {
  return (
    <Zeichnung titel="Vier Stufen der Behandlung: antibiotische Lösung zum Auftragen bei leichter Form; Antibiotika als Tabletten; Biologika als Spritzen, die die Entzündung gezielt bremsen; Operation, um Gänge und Narben zu entfernen">
      <Stufenliste
        stufen={[
          { titel: 'Lösung zum Auftragen', unter: 'Antibiotikum, bei leichter Form' },
          { titel: 'Antibiotika als Tabletten', unter: 'nach 3 Monaten prüfen, ob es reicht' },
          { titel: 'Biologika als Spritzen', unter: 'bremsen die Entzündung gezielt' },
          { titel: 'Operation', unter: 'entfernt Gänge und Narben', wichtig: true },
        ]}
      />
      <Unterzeile x={360} y={660} anker="middle">
        Immer dazu: Rauchstopp, Gewicht, Schmerzen behandeln
      </Unterzeile>
    </Zeichnung>
  );
}
