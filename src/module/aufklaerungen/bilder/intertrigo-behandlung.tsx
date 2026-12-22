import { Unterzeile, Zeichnung } from './bausteine';
import { Stufenliste } from './haut-ausschlag-teile';

/** Behandlung der wunden Hautfalte in Stufen; die erste gilt immer und reicht oft schon. */
export default function IntertrigoBehandlung() {
  return (
    <Zeichnung titel="Vier Stufen der Behandlung: immer trocken halten und Scheuern vermeiden; dann Schutzcreme oder Zinkpaste; Pilzcreme, wenn ein Pilz beteiligt ist; Kortisoncreme nur wenige Tage bei starker Entzündung">
      <Stufenliste
        stufen={[
          { titel: 'Trocken halten, nicht scheuern', unter: 'immer – reicht oft schon', wichtig: true },
          { titel: 'Schutzcreme oder Zinkpaste', unter: 'dünn auftragen' },
          { titel: 'Pilzcreme', unter: 'wenn ein Pilz beteiligt ist' },
          { titel: 'Kortisoncreme', unter: 'nur wenige Tage, bei starker Entzündung' },
        ]}
      />
      <Unterzeile x={360} y={660} anker="middle">
        Kommt es immer wieder: Blutzucker prüfen
      </Unterzeile>
    </Zeichnung>
  );
}
