import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Hand } from './haut-infekte-teile';

/** Ringe des Girlanden-Ausschlags auf dem Arm (Mitte), zu einem Netz verbunden. */
const RINGE: [number, number, number][] = [
  [494, 140, 18],
  [530, 132, 16],
  [556, 160, 15],
  [512, 172, 17],
  [486, 206, 16],
  [540, 200, 18],
  [516, 240, 16],
  [552, 252, 14],
  [488, 268, 15],
  [524, 290, 17],
  [494, 322, 14],
  [540, 330, 15],
];

/** Ringelröteln: rote Wangen, Girlanden am Arm, darunter der Hinweis für Schwangere. */
export default function KinderkrankheitenRingelroeteln() {
  return (
    <Zeichnung titel="Ringelröteln: links ein Kindergesicht mit knallroten Wangen, rechts ein Arm mit einem Ausschlag wie Girlanden aus roten Ringen. Darunter: Schwangere mit Kontakt melden sich gleich in der Frauenarztpraxis">
      {/* Gesicht */}
      <g transform="translate(200 220) scale(1.6)">
        <ellipse cx="-62" cy="0" rx="10" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="62" cy="0" rx="10" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="0" cy="0" rx="58" ry="66" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path
          d="M-56 -18 Q-54 -70 0 -68 Q54 -70 56 -18 Q40 -44 0 -46 Q-40 -44 -56 -18 Z"
          fill={F.petrolHell}
          stroke={F.linie}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <Folge ab={0.4} dauer={1.6}>
          <g fill={F.kupfer} opacity="0.85">
            <ellipse cx="-30" cy="16" rx="21" ry="17" />
            <ellipse cx="30" cy="16" rx="21" ry="17" />
          </g>
        </Folge>
        <circle cx="-20" cy="-6" r="5" fill={F.tief} />
        <circle cx="20" cy="-6" r="5" fill={F.tief} />
        <path d="M-12 36 Q0 42 12 36" {...KONTUR} stroke={F.tief} strokeWidth={3} />
      </g>
      <Etikett x={200} y={380} anker="middle">
        rote Wangen
      </Etikett>
      <Unterzeile x={200} y={412} anker="middle">
        wie nach einer Ohrfeige
      </Unterzeile>

      {/* Arm mit Girlanden */}
      <path
        d="M452 130 Q452 72 517 72 Q582 72 582 130 L566 380 Q566 400 556 410 L478 410 Q468 400 468 380 Z"
        fill={F.creme}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g transform="translate(517 440) rotate(180) scale(1.05)">
        <Hand />
      </g>
      <Folge ab={1.4} dauer={1.4}>
        <g fill="none" stroke={F.kupfer} strokeWidth="5">
          {RINGE.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      </Folge>
      <Etikett x={517} y={540} anker="middle">
        Girlanden
      </Etikett>
      <Unterzeile x={517} y={572} anker="middle">
        an Armen und Beinen
      </Unterzeile>

      {/* Schwangere */}
      <Folge ab={2.4}>
        <rect x="60" y="600" width="600" height="104" rx="26" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={360} y={644} anker="middle" farbe={F.kupferHell}>
          Schwanger und Kontakt?
        </Etikett>
        <Unterzeile x={360} y={680} anker="middle" farbe={F.linie}>
          gleich in der Frauenarztpraxis melden
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
