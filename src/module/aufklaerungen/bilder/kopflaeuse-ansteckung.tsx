import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Laus, Person } from './haut-infekte-teile';
import { Verboten } from './kacheln-teile';

/** Läuse krabbeln von Kopf zu Kopf; sie springen und fliegen nicht. */
export default function KopflaeuseAnsteckung() {
  return (
    <Zeichnung titel="Oben zwei Kinder, die die Köpfe zusammenstecken; eine Laus krabbelt über die Haare von einem Kopf zum anderen. Unten zwei durchgestrichene Zeichen: Läuse springen nicht und fliegen nicht">
      <g transform="translate(300 200) rotate(16)">
        <Person s={1.3} />
      </g>
      <g transform="translate(420 200) rotate(-16)">
        <Person s={1.3} haar={F.petrol} />
      </g>
      <g className="kopflaeuse-ansteckung-laus">
        <g transform="translate(360 150) rotate(90)">
          <Laus s={0.75} />
        </g>
      </g>
      <Etikett x={360} y={400} anker="middle">
        von Kopf zu Kopf
      </Etikett>
      <Unterzeile x={360} y={432} anker="middle">
        wenn sich die Haare berühren
      </Unterzeile>

      <Folge ab={2.2}>
        <g transform="translate(200 540)">
          <path d="M-60 40 Q0 -90 60 40" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" strokeDasharray="10 9" />
          <Laus s={0.5} />
          <Verboten r={62} />
        </g>
        <Unterzeile x={200} y={650} anker="middle">
          springen nicht
        </Unterzeile>
        <g transform="translate(520 540)">
          <ellipse cx="-30" cy="-16" rx="34" ry="16" fill="none" stroke={F.linie} strokeWidth="4" transform="rotate(-24 -30 -16)" />
          <ellipse cx="30" cy="-16" rx="34" ry="16" fill="none" stroke={F.linie} strokeWidth="4" transform="rotate(24 30 -16)" />
          <Laus s={0.5} />
          <Verboten r={62} />
        </g>
        <Unterzeile x={520} y={650} anker="middle">
          fliegen nicht
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
