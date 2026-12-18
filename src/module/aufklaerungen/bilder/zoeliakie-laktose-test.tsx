import { Folge, Zeichnung } from './bausteine';
import { Aehre, Schrittliste } from './ced-teile';
import { Verboten } from './kacheln-teile';

/** Reihenfolge bei Verdacht auf Zöliakie: erst testen, dann weglassen. */
export default function ZoeliakieLaktoseTest() {
  return (
    <Zeichnung titel="Vier Schritte untereinander: erstens Gluten weiter essen und nicht vorher weglassen, hervorgehoben; zweitens Bluttest auf Transglutaminase-IgA und Gesamt-IgA; drittens Magenspiegelung mit Proben aus dem Dünndarm; viertens dann glutenfrei, ein Leben lang">
      <Schrittliste
        schritte={[
          { titel: 'Gluten weiter essen', zeile: 'nicht vorher weglassen', warnung: true },
          { titel: 'Bluttest', zeile: 'Transglutaminase-IgA, Gesamt-IgA' },
          { titel: 'Magenspiegelung', zeile: 'Proben aus dem Dünndarm' },
          { titel: 'Dann glutenfrei', zeile: 'ein Leben lang' },
        ]}
      />
      <Folge ab={0.4}>
        <g transform="translate(616 105) scale(0.55)">
          <Aehre />
        </g>
      </Folge>
      <Folge ab={3.4}>
        <g transform="translate(616 585) scale(0.5)">
          <Aehre />
          <Verboten r={88} />
        </g>
      </Folge>
    </Zeichnung>
  );
}
