import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Eierstock im Schnitt, oben gesund mit einem reifenden Eibläschen, unten beim PCO-Syndrom:
// viele kleine Eibläschen liegen wie eine Perlenkette am Rand und reifen nicht aus.

const RAND: [number, number][] = Array.from({ length: 13 }, (_, i) => {
  const w = (i / 13) * Math.PI * 2 - Math.PI / 2;
  return [360 + Math.cos(w) * 150, 560 + Math.sin(w) * 76];
});

export default function PcoSyndrom() {
  return (
    <Zeichnung titel="Zwei Eierstöcke im Schnitt. Oben der gesunde: wenige Eibläschen, eines reift heran. Unten beim PCO-Syndrom: Der Eierstock ist größer, viele kleine Eibläschen liegen wie eine Perlenkette am Rand und reifen nicht aus">
      <Etikett x={60} y={76}>
        Gesunder Eierstock
      </Etikett>
      <Unterzeile x={60} y={108}>
        ein Eibläschen reift heran
      </Unterzeile>
      <ellipse cx="360" cy="230" rx="160" ry="88" {...KONTUR} fill={F.petrol} />
      {[
        [270, 220, 12],
        [320, 270, 9],
        [440, 262, 11],
        [300, 186, 8],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={F.leise} stroke={F.linie} strokeWidth="2" />
      ))}
      <Folge ab={0.6}>
        <circle cx="420" cy="208" r="36" fill={F.leise} stroke={F.linie} strokeWidth="4" />
        <circle cx="430" cy="200" r="9" fill={F.creme} />
      </Folge>

      <Etikett x={60} y={404} farbe={F.kupferHell}>
        PCO-Syndrom
      </Etikett>
      <Unterzeile x={60} y={436}>
        viele kleine bleiben am Rand liegen
      </Unterzeile>
      <ellipse cx="360" cy="560" rx="190" ry="108" {...KONTUR} fill={F.petrol} />
      {RAND.map(([cx, cy], i) => (
        <Folge key={i} ab={1.4 + i * 0.15} dauer={0.5}>
          <circle cx={cx} cy={cy} r="17" fill={F.kupferHell} stroke={F.linie} strokeWidth="2.5" />
        </Folge>
      ))}
    </Zeichnung>
  );
}
