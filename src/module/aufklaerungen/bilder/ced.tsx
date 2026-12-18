import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Darm } from './ced-teile';

/** Abwehrzellen in der Schleimhaut (Lupe), Mittelpunkte. */
const ZELLEN: [number, number][] = [
  [470, 360],
  [520, 384],
  [566, 352],
  [612, 380],
  [494, 412],
  [590, 418],
];

/** Der Darm von vorn mit einer entzündeten Stelle, rechts vergrößert: Abwehrzellen in der Schleimhaut. */
export default function Ced() {
  return (
    <Zeichnung titel="Links der Darm von vorn mit Dünndarm und Dickdarm; eine Stelle ist entzündet. Rechts vergrößert die Darmwand: Die Schleimhaut ist gerötet und geschwollen, viele Abwehrzellen greifen sie an">
      <g transform="translate(200 360) scale(1.15)">
        <Darm />
        <g className="ced-glut">
          <path d="M100 -40 L100 30" fill="none" stroke={F.kupfer} strokeWidth="24" strokeLinecap="round" />
        </g>
      </g>
      <Unterzeile x={110} y={170} anker="middle">
        Dickdarm
      </Unterzeile>
      <Unterzeile x={250} y={150} anker="start">
        Dünndarm
      </Unterzeile>
      <Zeiger von={[262, 160]} nach={[222, 262]} />

      {/* Verbindung zur Lupe */}
      <path d="M332 316 L414 268 M332 394 L414 452" fill="none" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />

      {/* Lupe */}
      <defs>
        <clipPath id="ced-lupe">
          <circle cx="540" cy="360" r="140" />
        </clipPath>
      </defs>
      <circle cx="540" cy="360" r="140" fill={F.tief} />
      <g clipPath="url(#ced-lupe)">
        {/* Darminneres oben, Wand darunter */}
        <rect x="390" y="420" width="300" height="100" fill={F.petrolDunkel} />
        <path d="M390 330 Q415 300 440 330 Q465 300 490 330 Q515 300 540 330 Q565 300 590 330 Q615 300 640 330 Q665 300 690 330 L690 440 L390 440 Z" fill={F.petrol} />
        <Folge ab={0.8}>
          <path d="M390 330 Q415 300 440 330 Q465 300 490 330 Q515 300 540 330 Q565 300 590 330 Q615 300 640 330 Q665 300 690 330 L690 440 L390 440 Z" fill={F.kupfer} opacity="0.85" />
        </Folge>
        <path d="M390 330 Q415 300 440 330 Q465 300 490 330 Q515 300 540 330 Q565 300 590 330 Q615 300 640 330 Q665 300 690 330" {...KONTUR} strokeWidth="3" />
        <path d="M390 440 L690 440" {...KONTUR} strokeWidth="3" />
        <Folge ab={1.6}>
          <g className="ced-zellen">
            {ZELLEN.map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} r="14" fill={F.creme} stroke={F.linie} strokeWidth="2.5" />
                <circle cx={x} cy={y} r="6" fill={F.petrolDunkel} />
              </g>
            ))}
          </g>
        </Folge>
      </g>
      <circle cx="540" cy="360" r="140" {...KONTUR} />

      <Unterzeile x={540} y={196} anker="middle">
        Schleimhaut
      </Unterzeile>
      <Folge ab={2.4}>
        <Etikett x={540} y={550} anker="middle" farbe={F.kupferHell}>
          entzündet
        </Etikett>
        <Unterzeile x={540} y={584} anker="middle">
          Abwehrzellen greifen an
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
