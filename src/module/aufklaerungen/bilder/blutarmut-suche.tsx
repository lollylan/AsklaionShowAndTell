import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Blutkoerperchen } from './stoffwechsel-blut-teile';

const REIHEN: { y: number; r: number; titel: string; zeile: string }[] = [
  { y: 240, r: 20, titel: 'klein', zeile: 'meist Eisenmangel: Ferritin prüfen' },
  { y: 410, r: 32, titel: 'normal groß', zeile: 'Nieren, Entzündung, Blutung' },
  { y: 580, r: 46, titel: 'groß', zeile: 'B12, Folsäure, Alkohol' },
];

/** Die Größe der roten Blutkörperchen (MCV) weist den Weg zur Ursache. */
export default function BlutarmutSuche() {
  return (
    <Zeichnung titel="Die Größe der roten Blutkörperchen im Blutbild, der Wert MCV, weist den Weg: klein – meist Eisenmangel, dann Ferritin prüfen; normal groß – Nieren, Entzündung oder Blutung; groß – Vitamin B12, Folsäure oder Alkohol">
      <Etikett x={360} y={70} anker="middle">
        Größe der Blutkörperchen
      </Etikett>
      <Unterzeile x={360} y={104} anker="middle">
        im Blutbild: MCV
      </Unterzeile>

      {REIHEN.map((r, i) => (
        <Folge key={r.titel} ab={0.8 + i * 1.0}>
          <rect x="50" y={r.y - 70} width="620" height="140" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
          <g transform={`translate(130 ${r.y})`}>
            <Blutkoerperchen r={r.r} />
          </g>
          <Etikett x={220} y={r.y - 8} farbe={i === 0 ? F.kupferHell : F.linie}>
            {r.titel}
          </Etikett>
          <Unterzeile x={220} y={r.y + 28}>
            {r.zeile}
          </Unterzeile>
        </Folge>
      ))}
    </Zeichnung>
  );
}
