import { Zeichnung } from './bausteine';
import { Schrittliste } from './ced-teile';

/** Die Behandlung in vier Schritten; der dritte (keine Durchfallstopper) ist hervorgehoben. */
export default function ClostridienDurchfallBehandlung() {
  return (
    <Zeichnung titel="Behandlung des Clostridien-Durchfalls in vier Schritten: das auslösende Antibiotikum wenn möglich absetzen, ein gezieltes Antibiotikum für den Darm über zehn Tage einnehmen, keine Durchfallstopper nehmen, und bei einem Rückfall, der 10 bis 20 von 100 Betroffenen trifft, wieder melden.">
      <Schrittliste
        schritte={[
          { titel: 'Auslöser absetzen', zeile: 'das bisherige Antibiotikum, wenn möglich' },
          { titel: 'Gezieltes Antibiotikum', zeile: 'wirkt im Darm, meist 10 Tage' },
          { titel: 'Keine Durchfallstopper', zeile: 'die Giftstoffe müssen hinaus', warnung: true },
          { titel: 'Rückfall? Wieder melden', zeile: 'bei 10 bis 20 von 100' },
        ]}
      />
    </Zeichnung>
  );
}
