import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

const STUFEN: { titel: string; zeile: string }[] = [
  { titel: 'Alltag', zeile: 'Ballaststoffe, Trinken, Bewegung' },
  { titel: 'Flohsamenschalen', zeile: 'quellen auf, Stuhl wird weich' },
  { titel: 'Macrogol', zeile: 'gut verträglich, auch über Jahre' },
  { titel: 'Facharzt', zeile: 'weitere Mittel, Untersuchungen' },
];

/** Stufenplan der Behandlung von unten nach oben; die nächste Stufe kommt erst, wenn die vorige nicht reicht. */
export default function VerstopfungBehandlung() {
  return (
    <Zeichnung titel="Stufenplan, von unten nach oben: erst Alltag mit Ballaststoffen, Trinken und Bewegung; dann Flohsamenschalen; dann Macrogol, gut verträglich, auch über Jahre; zuletzt der Facharzt mit weiteren Mitteln und Untersuchungen">
      <Etikett x={360} y={70} anker="middle">
        Schritt für Schritt
      </Etikett>
      {STUFEN.map((s, i) => {
        const y = 560 - i * 150;
        const x = 40 + i * 30;
        return (
          <Folge key={s.titel} ab={0.6 + i * 0.9}>
            <rect x={x} y={y} width="550" height="120" rx="20" fill={i === 2 ? F.petrol : F.petrolDunkel} stroke={i === 2 ? F.linie : F.leise} strokeWidth={i === 2 ? 4 : 2} />
            <circle cx={x + 56} cy={y + 60} r="32" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
            <text x={x + 56} y={y + 70} textAnchor="middle" fontSize="28" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
            <Etikett x={x + 110} y={y + 52}>
              {s.titel}
            </Etikett>
            <Unterzeile x={x + 110} y={y + 88}>
              {s.zeile}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
