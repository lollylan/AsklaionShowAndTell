import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

const X0 = 40;
const ZELLE = 37;
const SCHRITT = 43;
const BALKEN_Y = 200;

/** Tablette um (x, y). */
function Tablette({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <path d={`M${x - r * 0.7} ${y} L${x + r * 0.7} ${y}`} stroke={F.linie} strokeWidth="2.5" />
    </g>
  );
}

/** Einfache Figur, Mittelpunkt der Füße bei (x, boden), Größe s. */
function Figur({ x, boden, s }: { x: number; boden: number; s: number }) {
  return (
    <g>
      <circle cx={x} cy={boden - 150 * s} r={30 * s} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path
        d={`M${x - 42 * s} ${boden} L${x - 42 * s} ${boden - 80 * s} Q${x - 42 * s} ${boden - 112 * s} ${x - 10 * s} ${boden - 112 * s} L${x + 10 * s} ${boden - 112 * s} Q${x + 42 * s} ${boden - 112 * s} ${x + 42 * s} ${boden - 80 * s} L${x + 42 * s} ${boden} Z`}
        {...KONTUR}
        fill={F.petrol}
      />
    </g>
  );
}

/** Zwei Tabletten im Abstand von zwei Wochen; alle im Haushalt nehmen sie zur selben Zeit. */
export default function MadenwuermerBehandlung() {
  const letzte = X0 + 14 * SCHRITT;
  return (
    <Zeichnung titel="Oben fünfzehn Tage als Kästchen: Am ersten Tag eine Tablette, nach zwei Wochen eine zweite. Unten vier Menschen, Erwachsene und Kinder, jeder mit einer Tablette: alle im Haushalt werden zur selben Zeit behandelt">
      {Array.from({ length: 15 }, (_, i) => (
        <rect
          key={i}
          x={X0 + i * SCHRITT}
          y={BALKEN_Y}
          width={ZELLE}
          height="46"
          rx="6"
          fill={i === 0 || i === 14 ? F.kupfer : F.petrolDunkel}
          stroke={i === 0 || i === 14 ? F.linie : F.leise}
          strokeWidth="2"
        />
      ))}
      <Tablette x={X0 + ZELLE / 2} y={140} />
      <Etikett x={X0} y={90}>
        Tablette
      </Etikett>
      <Folge ab={1.4}>
        <Tablette x={letzte + ZELLE / 2} y={140} />
        <Etikett x={letzte + ZELLE} y={90} anker="end" farbe={F.kupferHell}>
          noch einmal
        </Etikett>
      </Folge>
      <path
        d={`M${X0 + ZELLE / 2} ${BALKEN_Y + 62} L${X0 + ZELLE / 2} ${BALKEN_Y + 72} L${letzte + ZELLE / 2} ${BALKEN_Y + 72} L${letzte + ZELLE / 2} ${BALKEN_Y + 62}`}
        fill="none"
        stroke={F.leise}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Unterzeile x={360} y={BALKEN_Y + 104} anker="middle">
        nach zwei Wochen
      </Unterzeile>

      {/* Familie */}
      <Folge ab={2.4}>
        <rect x="40" y="370" width="640" height="310" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Figur x={170} boden={600} s={1} />
        <Figur x={300} boden={600} s={1} />
        <Figur x={420} boden={600} s={0.72} />
        <Figur x={530} boden={600} s={0.6} />
        <Tablette x={226} y={500} r={16} />
        <Tablette x={356} y={500} r={16} />
        <Tablette x={462} y={530} r={14} />
        <Tablette x={566} y={545} r={13} />
        <Etikett x={360} y={640} anker="middle">
          alle im Haushalt
        </Etikett>
        <Unterzeile x={360} y={668} anker="middle">
          zur selben Zeit
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
