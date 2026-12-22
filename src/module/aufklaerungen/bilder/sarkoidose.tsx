import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Brustkorb } from './pneumothorax';

/** Geschwollene Lymphknoten an den Lungenwurzeln, je [x, y, Radius]. */
const KNOTEN: [number, number, number][] = [
  [322, 300, 17],
  [312, 338, 14],
  [330, 268, 13],
  [398, 300, 17],
  [408, 338, 14],
  [390, 268, 13],
];

/** Kleine Entzündungsknötchen im Lungengewebe. */
const HERDE: [number, number][] = [
  [262, 250],
  [236, 320],
  [276, 372],
  [244, 430],
  [296, 468],
  [458, 250],
  [484, 320],
  [444, 372],
  [476, 430],
  [424, 468],
];

/** Zellen eines Granuloms in der Lupe: ein dichter Haufen, außen ein Kranz. */
const ZELLEN: [number, number][] = [
  [0, 0],
  [22, -8],
  [-20, -12],
  [-8, 22],
  [16, 18],
  [2, -28],
  [-28, 10],
  [32, 6],
];

/** Sarkoidose: vergrößerte Lymphknoten zwischen den Lungenflügeln und Knötchen in der Lunge. */
export default function Sarkoidose() {
  return (
    <Zeichnung titel="Brustkorb von vorn: An beiden Lungenwurzeln sitzen vergrößerte Lymphknoten, im Lungengewebe verstreut kleine Entzündungsknötchen. Eine Lupe zeigt ein solches Knötchen, ein Granulom: ein dichter Haufen von Abwehrzellen">
      <g transform="translate(-76 -30) scale(0.86)">
        <Brustkorb>
          <Folge ab={1.6} von={0}>
            <g fill={F.kupferHell}>
              {HERDE.map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
              ))}
            </g>
          </Folge>
          <Folge ab={0.6} von={0}>
            {KNOTEN.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
            ))}
          </Folge>
        </Brustkorb>
      </g>

      {/* Lupe mit einem Granulom */}
      <Folge ab={2.4} von={0}>
        <path d="M328 244 L548 196 M330 256 L536 372" stroke={F.leise} strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="600" cy="286" r="96" fill={F.petrolHell} stroke={F.linie} strokeWidth="5" />
        <circle cx="600" cy="286" r="62" fill={F.kupferHell} fillOpacity="0.35" stroke={F.kupferHell} strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
        {ZELLEN.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={600 + x} cy={286 + y} r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
        ))}
      </Folge>
      <Etikett x={600} y={166} anker="middle" farbe={F.kupferHell}>
        Granulom
      </Etikett>
      <Unterzeile x={600} y={416} anker="middle">
        Entzündungsknötchen
      </Unterzeile>

      <Zeiger von={[150, 526]} nach={[196, 232]} />
      <Etikett x={40} y={556}>
        Vergrößerte Lymphknoten
      </Etikett>
      <Unterzeile x={40} y={588}>
        zwischen den Lungenflügeln
      </Unterzeile>

      <Etikett x={40} y={650}>
        Gutartig und nicht ansteckend
      </Etikett>
      <Unterzeile x={40} y={682}>
        kann jedes Organ betreffen
      </Unterzeile>
    </Zeichnung>
  );
}
