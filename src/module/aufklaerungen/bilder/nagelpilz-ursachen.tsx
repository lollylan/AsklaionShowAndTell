import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

/** Zehen eines rechten Fußes von oben: [Mitte x, Spitze y, halbe Breite]. */
const ZEHEN: [number, number, number][] = [
  [262, 196, 44],
  [350, 222, 30],
  [416, 246, 27],
  [474, 276, 25],
  [526, 314, 22],
];

/** Fußpilz zwischen den Zehen wandert in den Nagel des großen Zehs. */
export default function NagelpilzUrsachen() {
  return (
    <Zeichnung titel="Vorderfuß von oben: zwischen den kleinen Zehen sitzt Fußpilz, von dort wandert der Pilz in den Nagel des großen Zehs. Feuchte Wärme in engen Schuhen fördert das">
      {/* Zehen, darunter der Vorderfuß, der die Zehenansätze verdeckt */}
      {ZEHEN.map(([x, y, b]) => (
        <path
          key={x}
          d={`M${x - b} 470 L${x - b} ${y + b} A${b} ${b} 0 0 1 ${x + b} ${y + b} L${x + b} 470`}
          {...KONTUR}
          fill={F.petrol}
        />
      ))}
      <path d="M218 660 L218 440 L548 440 C556 520 560 600 556 660 Z" fill={F.petrol} />
      <path d="M218 660 L218 440" {...KONTUR} />
      <path d="M548 420 C556 520 560 600 556 660" {...KONTUR} />
      {/* Nägel */}
      {ZEHEN.map(([x, y, b], i) => (
        <rect
          key={`n${x}`}
          x={x - b * 0.62}
          y={y + b * 0.35}
          width={b * 1.24}
          height={b * 1.2}
          rx={b * 0.4}
          fill={i === 0 ? F.kupferHell : F.petrolHell}
          stroke={F.linie}
          strokeWidth="3"
        />
      ))}
      {/* Pilz im großen Zehennagel, vom vorderen Rand */}
      <g className="nagelpilz-ursachen-nagel-form">
        <path d="M236 222 L288 222 L288 246 C270 256 252 240 236 252 Z" fill={F.kupfer} />
      </g>
      {/* Fußpilz zwischen viertem und fünftem Zeh */}
      <g className="nagelpilz-ursachen-pilz-form" fill={F.kupfer}>
        <ellipse cx="501" cy="400" rx="12" ry="30" />
        <ellipse cx="446" cy="410" rx="9" ry="22" opacity="0.8" />
      </g>

      {/* Weg des Pilzes */}
      <Wachsen d="M496 450 C440 580 290 560 268 300" farbe={F.kupferHell} breite={5} dauer={2.2} ab={0.8} />
      <path d="M258 318 L268 290 L284 314 Z" fill={F.kupferHell} />

      <Etikett x={40} y={90}>
        Nagelpilz
      </Etikett>
      <Unterzeile x={40} y={122}>
        beginnt am vorderen Rand
      </Unterzeile>
      <Zeiger von={[150, 140]} nach={[250, 234]} />

      <Folge ab={0.4}>
        <Etikett x={690} y={330} anker="end" farbe={F.kupferHell}>
          Fußpilz
        </Etikett>
        <Unterzeile x={690} y={362} anker="end">
          zwischen
        </Unterzeile>
        <Unterzeile x={690} y={390} anker="end">
          den Zehen
        </Unterzeile>
        <Zeiger von={[588, 380]} nach={[506, 400]} />
      </Folge>

      <Unterzeile x={360} y={700} anker="middle">
        Feucht und warm: enge Schuhe, Sportsocken
      </Unterzeile>
    </Zeichnung>
  );
}
