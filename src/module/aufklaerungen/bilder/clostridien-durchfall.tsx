import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Staebchen } from './infekte-darm-keime-teile';

// Links die gesunde Darmflora: viele nützliche Bakterien, wenige Clostridien. Rechts nach einem
// Antibiotikum: die nützlichen fehlen, die Clostridien vermehren sich und geben Giftstoffe ab.

const L: [number, number] = [185, 290];
const R: [number, number] = [535, 290];

/** Nützliche Bakterien (verschiedene Formen) im linken Kreis, relativ zur Mitte. */
const GUTE: [number, number, number][] = [
  [-84, -40, 20],
  [-30, -86, -30],
  [40, -70, 60],
  [90, -20, -15],
  [-90, 30, 70],
  [-40, -20, -50],
  [22, -14, 10],
  [70, 46, 40],
  [-10, 44, -20],
  [-58, 84, 25],
  [28, 92, -40],
  [-2, -50, 80],
];
/** Clostridien rechts, in der Reihenfolge, in der sie dazukommen. */
const CLOS: [number, number, number][] = [
  [-20, 0, 15],
  [36, -30, -40],
  [-70, -46, 60],
  [10, 60, -20],
  [76, 34, 30],
  [-64, 50, -55],
  [-14, -84, 5],
  [60, -80, 70],
  [-100, 4, -10],
  [-30, 96, 40],
  [100, -22, -70],
  [44, 100, 10],
];

export default function ClostridienDurchfall() {
  return (
    <Zeichnung titel="Links die gesunde Darmflora: Viele nützliche Bakterien halten die wenigen Clostridien klein. Rechts nach einem Antibiotikum: Die nützlichen Bakterien fehlen, die Clostridien vermehren sich stark und bilden Giftstoffe, die den Dickdarm entzünden.">
      <circle cx={L[0]} cy={L[1]} r="140" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      {GUTE.map(([x, y, w], i) =>
        i % 3 === 2 ? (
          <circle key={i} cx={L[0] + x} cy={L[1] + y} r="11" fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
        ) : (
          <Staebchen key={i} x={L[0] + x} y={L[1] + y} w={w} farbe={F.petrolHell} rand={F.linie} />
        ),
      )}
      <Staebchen x={L[0] + 50} y={L[1] + 10} w={-30} />
      <Staebchen x={L[0] - 60} y={L[1] - 76} w={40} />

      {/* Antibiotikum */}
      <g transform="translate(360 240) rotate(-20)">
        <rect x="-26" y="-12" width="52" height="24" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M0 -12 L26 -12 A12 12 0 0 1 26 12 L0 12 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </g>
      <Pfeil d="M334 290 L384 290" farbe={F.leise} />

      <circle cx={R[0]} cy={R[1]} r="140" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <Staebchen x={R[0] - 96} y={R[1] - 70} w={30} farbe={F.petrolHell} rand={F.linie} />
      <circle cx={R[0] + 96} cy={R[1] + 70} r="11" fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
      {CLOS.map(([x, y, w], i) => (
        <Folge key={i} ab={1.0 + i * 0.25} von={0} dauer={0.5}>
          <Staebchen x={R[0] + x} y={R[1] + y} w={w} />
        </Folge>
      ))}

      <Etikett x={L[0]} y={88} anker="middle">
        Gesunde Darmflora
      </Etikett>
      <Unterzeile x={L[0]} y={120} anker="middle">
        hält Clostridien klein
      </Unterzeile>
      <Etikett x={R[0]} y={88} anker="middle" farbe={F.kupferHell}>
        Nach Antibiotika
      </Etikett>
      <Unterzeile x={R[0]} y={120} anker="middle">
        Clostridien vermehren sich
      </Unterzeile>

      {/* Darmwand mit Giftstoffen */}
      <Folge ab={4.4}>
        <path d="M60 560 Q120 536 180 560 T300 560 T420 560 T540 560 T660 560 L660 610 L60 610 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M300 560 Q360 536 420 560 T540 560 T660 560 L660 610 L300 610 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <g fill={F.kupferHell}>
          {[
            [400, 478],
            [470, 500],
            [540, 470],
            [600, 506],
            [350, 510],
            [510, 524],
          ].map(([x, y]) => (
            <path key={x} d={`M${x} ${y - 12} L${x + 9} ${y + 6} L${x - 9} ${y + 6} Z`} />
          ))}
        </g>
        <Etikett x={360} y={662} anker="middle" farbe={F.kupferHell}>
          Giftstoffe entzünden den Dickdarm
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
