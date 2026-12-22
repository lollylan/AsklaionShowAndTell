import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Becher } from './urintest';

// Was den Urintest verfälscht: Periode oder Ausfluss, hoch dosiertes Vitamin C, eine Probe,
// die lange steht. Kann die Probe nicht gleich gebracht werden: Kühlschrank, bis zum nächsten Tag.

const LINKS = 190;
const RECHTS = 530;

export default function UrintestStoerer() {
  return (
    <Zeichnung titel="Was den Urintest verfälschen kann: Periode oder Ausfluss, hoch dosiertes Vitamin C und eine Probe, die lange gestanden hat. Kann die Probe nicht gleich gebracht werden, kommt sie verschlossen in den Kühlschrank, höchstens bis zum nächsten Tag.">
      {/* Periode */}
      <path d={`M${LINKS} 70 C${LINKS - 50} 140 ${LINKS - 56} 160 ${LINKS - 56} 180 A56 56 0 0 0 ${LINKS + 56} 180 C${LINKS + 56} 160 ${LINKS + 50} 140 ${LINKS} 70 Z`} {...KONTUR} fill={F.kupfer} />
      <Etikett x={LINKS} y={286} anker="middle">
        Periode, Ausfluss
      </Etikett>
      <Unterzeile x={LINKS} y={316} anker="middle">
        bitte Bescheid sagen
      </Unterzeile>

      {/* Vitamin C */}
      <ellipse cx={RECHTS} cy="160" rx="78" ry="62" {...KONTUR} fill={F.kupferHell} />
      <path d={`M${RECHTS - 78} 160 L${RECHTS + 78} 160`} stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" />
      <Etikett x={RECHTS} y={286} anker="middle">
        Vitamin C
      </Etikett>
      <Unterzeile x={RECHTS} y={316} anker="middle">
        hoch dosiert
      </Unterzeile>

      <path d="M90 360 L630 360" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      {/* Lange gestanden: Becher und Uhr */}
      <Becher x={LINKS - 50} y={560} />
      <circle cx={LINKS + 70} cy="490" r="52" {...KONTUR} fill={F.petrolDunkel} />
      <path d={`M${LINKS + 70} 490 L${LINKS + 70} 456 M${LINKS + 70} 490 L${LINKS + 96} 504`} {...KONTUR} />
      <Etikett x={LINKS} y={612} anker="middle">
        Lange gestanden
      </Etikett>
      <Unterzeile x={LINKS} y={642} anker="middle">
        Probe frisch bringen
      </Unterzeile>

      {/* Kühlschrank */}
      <rect x={RECHTS - 60} y="400" width="120" height="170" rx="12" {...KONTUR} fill={F.petrol} />
      <path d={`M${RECHTS - 60} 462 L${RECHTS + 60} 462`} {...KONTUR} />
      <path d={`M${RECHTS - 40} 424 L${RECHTS - 40} 444 M${RECHTS - 40} 486 L${RECHTS - 40} 522`} {...KONTUR} strokeWidth="6" />
      <path d={`M${RECHTS + 14} 516 l0 36 M${RECHTS - 2} 525 l32 18 M${RECHTS + 30} 525 l-32 18`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      <Etikett x={RECHTS} y={612} anker="middle">
        Sonst: Kühlschrank
      </Etikett>
      <Unterzeile x={RECHTS} y={642} anker="middle">
        bis zum nächsten Tag
      </Unterzeile>
    </Zeichnung>
  );
}
