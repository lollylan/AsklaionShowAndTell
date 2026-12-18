import { Folge, Zeichnung } from './bausteine';
import { Blister, Helicobacter, Schrittliste } from './ced-teile';

/** Ablauf bei Helicobacter: Pause, Test, Kombination über 10 bis 14 Tage, Kontrolltest. */
export default function MagengeschwuerBehandlung() {
  return (
    <Zeichnung titel="Vier Schritte untereinander: erstens zwei Wochen vor dem Test keine Säureblocker; zweitens Atem- oder Stuhltest auf Helicobacter; drittens 10 bis 14 Tage mehrere Medikamente zusammen, Säureblocker und Antibiotika, hervorgehoben; viertens frühestens vier Wochen danach der Kontrolltest">
      <Schrittliste
        schritte={[
          { titel: '2 Wochen Pause', zeile: 'keine Säureblocker vor dem Test' },
          { titel: 'Atem- oder Stuhltest', zeile: 'auf Helicobacter' },
          { titel: '10 bis 14 Tage', zeile: 'Säureblocker und Antibiotika', warnung: true },
          { titel: 'Kontrolltest', zeile: 'frühestens 4 Wochen danach' },
        ]}
      />
      <Folge ab={1.4}>
        <g transform="translate(596 265)">
          <Helicobacter />
        </g>
      </Folge>
      <Folge ab={2.4}>
        <g transform="translate(606 425) scale(0.5)">
          <Blister />
        </g>
      </Folge>
    </Zeichnung>
  );
}
