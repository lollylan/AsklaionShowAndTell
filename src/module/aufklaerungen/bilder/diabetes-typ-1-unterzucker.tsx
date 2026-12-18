import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const LINKS = 190;
const RECHTS = 530;

/** Vier Plättchen Traubenzucker um (x, y). */
function Traubenzucker({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[-1, 1].flatMap((a) =>
        [-1, 1].map((b) => (
          <g key={`${a}${b}`}>
            <rect x={x + a * 24 - 20} y={y + b * 24 - 20} width="40" height="40" rx="7" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
            <circle cx={x + a * 24} cy={y + b * 24} r="5" fill={F.kupferHell} />
          </g>
        )),
      )}
    </g>
  );
}

/** Uhr, die Viertelstunde läuft ab. */
function Uhr({ x, y }: { x: number; y: number }) {
  const r = 52;
  const h = (r - 8) / 2;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <Wachsen d={`M${x} ${y - h} A${h} ${h} 0 0 1 ${x + h} ${y}`} farbe={F.petrolHell} breite={r - 8} kappe="butt" ab={1.8} dauer={2.4} />
      <line x1={x} y1={y} x2={x} y2={y - 36} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + 30} y2={y} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <circle cx={x} cy={y} r="6" fill={F.linie} />
    </g>
  );
}

/** Messgerät. */
function Geraet({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 40} y={y - 54} width="80" height="108" rx="16" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <rect x={x - 28} y={y - 40} width="56" height="40" rx="6" fill={F.tief} stroke={F.leise} strokeWidth="2" />
      <path d={`M${x - 18} ${y - 14} L${x - 6} ${y - 26} L${x + 4} ${y - 18} L${x + 18} ${y - 30}`} fill="none" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={y + 28} r="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Nasenspray mit Sprühnebel. */
function Nasenspray({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 26} y={y - 6} width="52" height="66" rx="10" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <path d={`M${x - 34} ${y - 6} L${x + 34} ${y - 6}`} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x - 10} ${y - 8} L${x - 8} ${y - 50} Q${x} ${y - 60} ${x + 8} ${y - 50} L${x + 10} ${y - 8} Z`} fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      {[
        [-18, -74],
        [0, -82],
        [18, -74],
        [-8, -94],
        [10, -96],
      ].map(([dx, dy]) => (
        <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r="4" fill={F.leise} />
      ))}
    </g>
  );
}

/** Notruf. */
function Notruf({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="54" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <text x={x} y={y + 12} textAnchor="middle" fontSize="36" fontWeight="700" fill={F.linie}>
        112
      </text>
    </g>
  );
}

/** Unterzucker: Wer wach ist, isst Zucker; wer nicht ansprechbar ist, bekommt Glukagon in die Nase. */
export default function DiabetesTyp1Unterzucker() {
  return (
    <Zeichnung titel="Unterzucker unter 70 mg/dl. Links, wenn man noch ansprechbar ist: Traubenzucker essen, 15 Minuten warten, nachmessen. Rechts, wenn jemand nicht mehr ansprechbar ist: Angehörige geben Glukagon als Nasenspray und rufen 112">
      <Etikett x={360} y={56} anker="middle" farbe={F.kupferHell}>
        Unterzucker: unter 70 mg/dl
      </Etikett>
      <line x1="360" y1="110" x2="360" y2="680" stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />

      {/* Links: ansprechbar */}
      <Etikett x={LINKS} y={130} anker="middle">
        ansprechbar
      </Etikett>
      <Folge ab={0.6}>
        <Traubenzucker x={LINKS} y={240} />
      </Folge>
      <Folge ab={1.4}>
        <Pfeil d={`M${LINKS} 306 L${LINKS} 338`} farbe={F.leise} breite={4} />
        <Uhr x={LINKS} y={404} />
      </Folge>
      <Folge ab={4.2}>
        <Pfeil d={`M${LINKS} 470 L${LINKS} 500`} farbe={F.leise} breite={4} />
        <Geraet x={LINKS} y={566} />
      </Folge>
      <Unterzeile x={LINKS} y={668} anker="middle">
        nach 15 Minuten messen
      </Unterzeile>

      {/* Rechts: nicht ansprechbar */}
      <Etikett x={RECHTS} y={130} anker="middle" farbe={F.kupferHell}>
        nicht ansprechbar
      </Etikett>
      <Folge ab={5.2}>
        <Nasenspray x={RECHTS} y={290} />
      </Folge>
      <Folge ab={6.2}>
        <Pfeil d={`M${RECHTS} 380 L${RECHTS} 436`} farbe={F.leise} breite={4} />
        <Notruf x={RECHTS} y={510} />
      </Folge>
      <Unterzeile x={RECHTS} y={636} anker="middle">
        Glukagon in die Nase,
      </Unterzeile>
      <Unterzeile x={RECHTS} y={668} anker="middle">
        nichts in den Mund
      </Unterzeile>
    </Zeichnung>
  );
}
