import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Niere (wie in nierensteine.tsx), Einbuchtung nach rechts, Mittelpunkt (0, 0). */
const NIERE =
  'M20 -100 C-40 -125 -85 -70 -80 0 C-75 75 -30 120 25 100 C60 88 62 55 45 30 C32 12 32 -12 45 -30 C62 -55 58 -85 20 -100 Z';

const ZYSTENNIERE: [number, number, number][] = [
  [-40, -60, 22],
  [10, -78, 16],
  [-58, -12, 18],
  [-20, -24, 14],
  [-50, 38, 20],
  [-8, 20, 13],
  [-14, 72, 18],
  [26, 70, 11],
  [24, -48, 12],
];

/** Links eine Niere mit einer einfachen Zyste, rechts Zystennieren voller Zysten. */
export default function Nierenzyste() {
  return (
    <Zeichnung titel="Links eine normale Niere mit einer einzelnen Zyste am Rand: harmlos, die Niere arbeitet normal. Rechts eine größere Niere voller Zysten: das sind Zystennieren, eine erbliche Krankheit">
      <Etikett x={180} y={120} anker="middle">
        einfache Zyste
      </Etikett>
      <Unterzeile x={180} y={154} anker="middle">
        sehr häufig, harmlos
      </Unterzeile>
      <g transform="translate(190 370) scale(1.3)">
        <path d={NIERE} {...KONTUR} fill={F.petrol} />
        <circle cx="-62" cy="-62" r="30" fill={F.leise} stroke={F.linie} strokeWidth="3" />
      </g>
      <Zeiger von={[80, 560]} nach={[100, 300]} />
      <Unterzeile x={40} y={590}>
        Zyste am Rand
      </Unterzeile>

      <Folge ab={1}>
        <Etikett x={530} y={120} anker="middle" farbe={F.kupferHell}>
          Zystennieren
        </Etikett>
        <Unterzeile x={530} y={154} anker="middle">
          erblich, beide Nieren
        </Unterzeile>
        <g transform="translate(540 380) scale(1.6)">
          <path d={NIERE} {...KONTUR} strokeWidth={3} fill={F.petrol} />
          {ZYSTENNIERE.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupferHell} stroke={F.linie} strokeWidth="2" />
          ))}
        </g>
        <Unterzeile x={540} y={600} anker="middle">
          Niere wird groß
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
