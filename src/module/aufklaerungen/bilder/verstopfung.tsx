import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Dickdarm als Rahmen: aufsteigend, quer, absteigend, dann Sigma und Enddarm. */
export const DICKDARM =
  'M170 560 L170 250 C170 205 195 195 235 195 L485 195 C525 195 550 205 550 250 L550 470 C550 540 470 520 420 560 L400 610';

/** Kotballen von weich (vorn) nach hart (hinten): x, y, Radius. */
const BALLEN: [number, number, number][] = [
  [550, 300, 20],
  [550, 352, 22],
  [550, 406, 23],
  [546, 462, 24],
  [500, 520, 24],
  [446, 544, 25],
  [410, 584, 23],
];

/** Wassertropfen um (0, 0). */
function Tropfen({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y - 16} C${x} ${y - 16} ${x - 11} ${y} ${x - 11} ${y + 5} A11 11 0 0 0 ${x + 11} ${y + 5} C${x + 11} ${y} ${x} ${y - 16} ${x} ${y - 16} Z`}
      fill={F.petrolHell}
      stroke={F.linie}
      strokeWidth="2.5"
    />
  );
}

/** Harter, klumpiger Kotballen aus mehreren kleinen Knollen. */
export function Klumpen({ x, y, r }: { x: number; y: number; r: number }) {
  const k = r * 0.66;
  return (
    <g fill={F.kupfer} stroke={F.linie} strokeWidth="2.5">
      <circle cx={x - k * 0.7} cy={y - k * 0.5} r={k} />
      <circle cx={x + k * 0.75} cy={y - k * 0.35} r={k * 0.9} />
      <circle cx={x - k * 0.2} cy={y + k * 0.65} r={k * 0.95} />
      <circle cx={x + k * 0.85} cy={y + k * 0.7} r={k * 0.7} />
    </g>
  );
}

/** Verstopfung: Der Stuhl wandert langsam, verliert Wasser und wird hinten hart. */
export default function Verstopfung() {
  return (
    <Zeichnung titel="Dickdarm als Rahmen. Der Stuhl wandert langsam hindurch, ihm wird Wasser entzogen; im absteigenden Teil und am Ausgang liegen harte, klumpige Kotballen und stauen sich">
      <Etikett x={360} y={150} anker="middle">
        Dickdarm
      </Etikett>

      {/* Darm: heller Rand, dann Füllung */}
      <path d={DICKDARM} {...KONTUR} strokeWidth="70" />
      <path d={DICKDARM} {...KONTUR} stroke={F.petrol} strokeWidth="62" />
      {/* Einschnürungen */}
      <path
        d="M137 320 H203 M137 420 H203 M137 510 H203 M290 162 V228 M380 162 V228 M440 162 V228"
        {...KONTUR}
        stroke={F.petrolDunkel}
        strokeWidth="3"
      />
      {/* Stuhl wandert langsam */}
      <Fluss d={DICKDARM} farbe={F.kupferHell} breite={12} dauer={3.2} />

      {/* harte Kotballen, nacheinander von vorn nach hinten */}
      {BALLEN.map(([x, y, r], i) => (
        <Folge key={`${x}-${y}`} ab={0.6 + i * 0.35}>
          <Klumpen x={x} y={y} r={r} />
        </Folge>
      ))}

      {/* Wasser wird entzogen */}
      <Folge ab={3.2}>
        <Pfeil d="M508 330 L470 330" farbe={F.leise} breite={4} />
        <Pfeil d="M508 410 L470 410" farbe={F.leise} breite={4} />
        <Tropfen x={446} y={326} />
        <Tropfen x={446} y={406} />
        <Unterzeile x={340} y={330} anker="middle">
          Wasser wird
        </Unterzeile>
        <Unterzeile x={340} y={358} anker="middle">
          entzogen
        </Unterzeile>
      </Folge>

      <Folge ab={4.0}>
        <Etikett x={360} y={676} anker="middle" farbe={F.kupferHell}>
          Stuhl wird hart und staut sich
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
