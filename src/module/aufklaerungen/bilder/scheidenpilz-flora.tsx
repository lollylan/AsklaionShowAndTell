import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

/** Milchsäurebakterien als Stäbchen: [x, y, Winkel] relativ zur Kreismitte. */
const STAEBCHEN: [number, number, number][] = [
  [-80, -60, 20],
  [-20, -90, -30],
  [50, -70, 60],
  [90, -10, -10],
  [-100, 10, 80],
  [-40, -20, 40],
  [20, -10, -60],
  [70, 50, 30],
  [-70, 70, -20],
  [0, 60, 10],
  [-10, 110, 70],
  [60, 100, -40],
];

/** Andere Bakterien als kleine Punkte in Haufen. */
const KEIME: [number, number][] = [];
for (const [hx, hy] of [
  [-30, -60],
  [40, -80],
  [80, 20],
  [-30, 40],
  [30, 30],
  [-10, 100],
  [70, 90],
]) {
  for (const [dx, dy] of [
    [0, 0],
    [12, 4],
    [-8, 10],
    [6, -12],
    [-12, -6],
    [16, -8],
  ]) {
    KEIME.push([hx + dx, hy + dy]);
  }
}

function Stab({ x, y, w }: { x: number; y: number; w: number }) {
  return <rect x={x - 22} y={y - 7} width="44" height="14" rx="7" transform={`rotate(${w} ${x} ${y})`} fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />;
}

/** Scheidenflora unter dem Mikroskop: links gesund mit Milchsäurebakterien, rechts Vaginose mit anderen Bakterien. */
export default function ScheidenpilzFlora() {
  return (
    <Zeichnung titel="Zwei Kreise wie unter dem Mikroskop. Links gesund: viele stäbchenförmige Milchsäurebakterien halten das Milieu sauer. Rechts bakterielle Vaginose: nur noch wenige Milchsäurebakterien, dafür viele andere Bakterien in Haufen. Unten: Spülungen und Seife stören das Gleichgewicht">
      <Etikett x={185} y={110} anker="middle">
        gesund
      </Etikett>
      <Etikett x={535} y={110} anker="middle" farbe={F.kupferHell}>
        Vaginose
      </Etikett>

      {/* gesund */}
      <circle cx="185" cy="320" r="150" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <g transform="translate(185 310)">
        {STAEBCHEN.map(([x, y, w]) => (
          <Stab key={`${x}-${y}`} x={x} y={y} w={w} />
        ))}
      </g>
      <Unterzeile x={185} y={510} anker="middle">
        Milchsäurebakterien
      </Unterzeile>

      {/* Vaginose */}
      <circle cx="535" cy="320" r="150" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
      <g transform="translate(535 310)">
        {STAEBCHEN.map(([x, y, w], i) =>
          i % 4 === 0 ? (
            <Stab key={`${x}-${y}`} x={x} y={y} w={w} />
          ) : (
            <g key={`${x}-${y}`} className="scheidenpilz-flora-weg" opacity="0">
              <Stab x={x} y={y} w={w} />
            </g>
          ),
        )}
        <Folge ab={2.2} dauer={1.6} von={0}>
          {KEIME.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={F.kupfer} />
          ))}
        </Folge>
      </g>
      <Unterzeile x={535} y={510} anker="middle">
        andere Bakterien wuchern
      </Unterzeile>

      <Folge ab={3.6}>
        <Unterzeile x={360} y={620} anker="middle">
          Spülungen und Seife stören das Gleichgewicht
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
