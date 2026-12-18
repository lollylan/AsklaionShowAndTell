import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const STUFEN = [
  { titel: 'Mesalazin', zeile: 'Tablette, Zäpfchen, Schaum', warnung: false },
  { titel: 'Kortison', zeile: 'nur im Schub, kurz', warnung: true },
  { titel: 'Abwehr dämpfen', zeile: 'Azathioprin, Biologika', warnung: false },
  { titel: 'Operation', zeile: 'selten', warnung: false },
];

/** Behandlung in Stufen, von unten nach oben stärker. */
export default function CedBehandlung() {
  return (
    <Zeichnung titel="Vier Stufen von unten nach oben: Mesalazin als Tablette, Zäpfchen oder Schaum; Kortison nur im Schub und kurz, hervorgehoben; Mittel, die die Abwehr dämpfen, etwa Azathioprin und Biologika; ganz oben selten eine Operation">
      <Pfeil d="M56 640 L56 170" farbe={F.leise} breite={4} />
      {STUFEN.map((s, i) => {
        const y = 540 - i * 130;
        const x = 96 + i * 36;
        return (
          <Folge key={s.titel} ab={0.5 + i * 0.9}>
            <rect
              x={x}
              y={y}
              width={624 - x}
              height="100"
              rx="20"
              fill={F.petrolDunkel}
              stroke={s.warnung ? F.kupfer : F.leise}
              strokeWidth={s.warnung ? 4 : 2}
            />
            <circle cx={x + 50} cy={y + 50} r="26" fill={s.warnung ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="3" />
            <text x={x + 50} y={y + 59} textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
            <Etikett x={x + 96} y={y + 44} farbe={s.warnung ? F.kupferHell : F.linie}>
              {s.titel}
            </Etikett>
            <Unterzeile x={x + 96} y={y + 78}>
              {s.zeile}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
