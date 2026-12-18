import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Laus } from './haut-infekte-teile';

const HAARE = ['M470 600 C462 460 478 300 466 120', 'M545 600 C552 440 536 290 548 110', 'M620 600 C612 470 628 320 618 130'];
const NISSEN: [number, number, number][] = [
  [473, 566, -4],
  [548, 548, 3],
  [620, 570, -3],
  [469, 520, -4],
];

/** Kopflaus stark vergrößert; daneben Haare mit Nissen dicht an der Kopfhaut. */
export default function Kopflaeuse() {
  return (
    <Zeichnung titel="Links eine Kopflaus, stark vergrößert, in Wirklichkeit zwei bis drei Millimeter groß. Rechts drei Haare, die aus der Kopfhaut wachsen. Dicht an der Kopfhaut kleben kleine ovale Eier, die Nissen">
      <g className="kopflaeuse-laus-form">
        <g transform="translate(190 270)">
          <Laus s={2.7} />
        </g>
      </g>
      <Etikett x={190} y={470} anker="middle">
        Kopflaus
      </Etikett>
      <Unterzeile x={190} y={502} anker="middle">
        2 bis 3 mm groß
      </Unterzeile>

      {/* Kopfhaut und Haare */}
      <rect x="400" y="600" width="290" height="50" fill={F.petrolHell} />
      <path d="M400 600 L690 600" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {HAARE.map((d) => (
        <path key={d} d={d} fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      ))}
      {NISSEN.map(([x, y, w], i) => (
        <Folge key={`${x}-${y}`} ab={0.8 + i * 0.4}>
          <ellipse cx={x + 9} cy={y} rx="9" ry="15" transform={`rotate(${w} ${x} ${y})`} fill={F.kupferHell} stroke={F.linie} strokeWidth="2.5" />
        </Folge>
      ))}
      <Unterzeile x={545} y={684} anker="middle">
        Kopfhaut
      </Unterzeile>

      <Folge ab={2.4}>
        <Etikett x={250} y={600} anker="middle" farbe={F.kupferHell}>
          Eier, Nissen
        </Etikett>
        <Unterzeile x={250} y={632} anker="middle">
          kleben fest am Haar
        </Unterzeile>
        <Zeiger von={[340, 592]} nach={[474, 560]} />
      </Folge>
    </Zeichnung>
  );
}
