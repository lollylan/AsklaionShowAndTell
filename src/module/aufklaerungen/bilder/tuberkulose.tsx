import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Lunge von vorn mit einem Entzündungsherd oben in einem Lungenflügel, darin die stäbchenförmigen
// Bakterien. In Bewegung erscheint erst der Herd, dann nacheinander die Bakterien.

const FLUEGEL_A =
  'M330 200 C280 190 200 240 170 330 C140 420 140 520 170 580 C200 612 280 602 330 570 C345 480 345 300 330 200 Z';
const FLUEGEL_B =
  'M390 200 C440 190 520 240 550 330 C580 420 580 520 550 580 C520 612 440 602 390 570 C375 480 375 300 390 200 Z';
const ATEMWEGE = [
  'M360 130 L360 290',
  'M360 290 C340 310 310 320 290 345',
  'M360 290 C380 310 410 320 430 345',
  'M290 345 C270 380 250 410 230 450',
  'M290 345 C285 400 280 460 270 520',
  'M430 345 C450 380 470 410 490 450',
  'M430 345 C435 400 440 460 450 520',
];

/**
 * Lunge von vorn in der Fläche 720 × 720 (Flügel von x 150 bis 570, y 130 bis 605).
 * `innen` liegt auf dem Gewebe und wird auf die beiden Flügel beschnitten; `praefix` macht die
 * clipPath-id eindeutig.
 */
export function Lunge({ praefix, innen }: { praefix: string; innen?: ReactNode }) {
  const clip = `${praefix}-lunge`;
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <path d={FLUEGEL_A} />
          <path d={FLUEGEL_B} />
        </clipPath>
      </defs>
      <path d={FLUEGEL_A} fill={F.petrol} />
      <path d={FLUEGEL_B} fill={F.petrol} />
      <g clipPath={`url(#${clip})`}>{innen}</g>
      <path d={FLUEGEL_A} {...KONTUR} />
      <path d={FLUEGEL_B} {...KONTUR} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {ATEMWEGE.map((d) => (
          <path key={`w-${d}`} d={d} stroke={F.linie} strokeWidth="14" />
        ))}
        {ATEMWEGE.map((d) => (
          <path key={`i-${d}`} d={d} stroke={F.tief} strokeWidth="6" />
        ))}
      </g>
    </g>
  );
}

/** Stäbchen im Herd: [x, y, Drehung]. */
const STAEBCHEN: [number, number, number][] = [
  [462, 262, 20],
  [500, 284, -35],
  [478, 312, 60],
  [520, 322, 10],
  [448, 300, -60],
  [506, 250, 75],
];

export default function Tuberkulose() {
  return (
    <Zeichnung titel="Lunge von vorn: Oben in einem Lungenflügel sitzt ein Entzündungsherd mit Tuberkulosebakterien. Typisch sind Husten über mehr als drei Wochen, Nachtschweiß, Fieber und Gewichtsverlust.">
      <Lunge
        praefix="tuberkulose"
        innen={
          <Folge ab={0.4} von={0}>
            <ellipse cx="486" cy="288" rx="78" ry="66" fill={F.kupfer} />
            <ellipse cx="486" cy="288" rx="52" ry="42" fill={F.kupferHell} opacity="0.55" />
          </Folge>
        }
      />
      {STAEBCHEN.map(([x, y, w], i) => (
        <Folge key={`${x}-${y}`} ab={1.2 + i * 0.35} von={0}>
          <line
            x1={x - 9}
            y1={y}
            x2={x + 9}
            y2={y}
            stroke={F.creme}
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${w} ${x} ${y})`}
          />
        </Folge>
      ))}

      <Etikett x={690} y={70} anker="end" farbe={F.kupferHell}>
        Entzündungsherd
      </Etikett>
      <Unterzeile x={690} y={102} anker="end">
        mit Bakterien, oft oben
      </Unterzeile>
      <Zeiger von={[600, 116]} nach={[530, 240]} />

      <Etikett x={30} y={70}>
        Lunge
      </Etikett>
      <Unterzeile x={30} y={102}>
        meist betroffen
      </Unterzeile>
      <Zeiger von={[110, 116]} nach={[215, 300]} />

      <Etikett x={360} y={656} anker="middle" farbe={F.kupferHell}>
        Husten länger als 3 Wochen
      </Etikett>
      <Unterzeile x={360} y={688} anker="middle">
        Nachtschweiß, Fieber, Gewichtsverlust
      </Unterzeile>
    </Zeichnung>
  );
}
