import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Tube } from './haut-infekte-teile';

/** Wenige Stellen: Creme; größere Fläche: Antibiotikum; Kita erst 24 Stunden nach Beginn der Antibiotika. */
export default function ImpetigoBehandlung() {
  return (
    <Zeichnung titel="Links: bei wenigen kleinen Stellen reicht eine Creme. Rechts: bei einer größeren Fläche gibt es ein Antibiotikum als Saft oder Tabletten. Unten hervorgehoben eine Uhr: in Kita oder Schule erst 24 Stunden nach Beginn der Antibiotika">
      <rect x="40" y="50" width="310" height="370" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g fill={F.kupferHell} stroke={F.kupfer} strokeWidth="3">
        <ellipse cx="160" cy="120" rx="14" ry="9" />
        <ellipse cx="220" cy="140" rx="11" ry="8" />
      </g>
      <g transform="translate(190 240)">
        <Tube />
      </g>
      <Etikett x={195} y={350} anker="middle">
        wenige Stellen
      </Etikett>
      <Unterzeile x={195} y={384} anker="middle">
        Creme
      </Unterzeile>

      <Folge ab={1.2}>
        <rect x="370" y="50" width="310" height="370" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <g fill={F.kupferHell} stroke={F.kupfer} strokeWidth="3">
          <ellipse cx="450" cy="110" rx="16" ry="10" />
          <ellipse cx="500" cy="134" rx="13" ry="9" />
          <ellipse cx="560" cy="112" rx="15" ry="10" />
          <ellipse cx="610" cy="140" rx="12" ry="8" />
          <ellipse cx="530" cy="166" rx="11" ry="8" />
        </g>
        <path d="M488 210 L552 210 L560 300 Q560 312 548 312 L492 312 Q480 312 480 300 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <rect x="500" y="190" width="40" height="20" rx="3" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <circle cx="600" cy="280" r="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <circle cx="620" cy="250" r="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <Etikett x={525} y={350} anker="middle">
          größere Fläche
        </Etikett>
        <Unterzeile x={525} y={384} anker="middle">
          Antibiotikum
        </Unterzeile>
      </Folge>

      <Folge ab={2.4}>
        <rect x="40" y="450" width="640" height="230" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <circle cx="160" cy="565" r="70" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <Wachsen d="M160 535 A30 30 0 1 1 159.9 535" farbe={F.kupfer} breite={60} kappe="butt" dauer={2.4} ab={2.8} />
        <circle cx="160" cy="565" r="6" fill={F.linie} />
        <Etikett x={260} y={540} farbe={F.kupferHell}>
          Kita und Schule
        </Etikett>
        <Unterzeile x={260} y={578}>
          erst 24 Stunden nach
        </Unterzeile>
        <Unterzeile x={260} y={608}>
          Beginn der Antibiotika
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
