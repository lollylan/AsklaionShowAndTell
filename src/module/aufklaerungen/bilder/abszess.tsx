import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hautschnitt } from './haut-infekte-teile';

/** Hautschnitt im Vergleich: links Furunkel am Haarbalg, rechts tieferer, abgekapselter Abszess. */
export default function Abszess() {
  return (
    <Zeichnung titel="Zwei Schnitte durch die Haut. Links ein Furunkel: um einen Haarbalg ist die Haut entzündet und gerötet, in der Mitte ein Eiterpfropf mit gelblicher Spitze. Rechts ein Abszess: tiefer in der Haut eine größere Eiterhöhle mit einer Kapsel darum, die Haut darüber wölbt sich vor">
      <Hautschnitt x={40} y={200} b={300} h={360} />
      <Hautschnitt x={380} y={200} b={300} h={360} />

      {/* Furunkel */}
      <path d="M120 200 Q190 140 260 200 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="190" cy="310" rx="74" ry="108" fill={F.kupfer} opacity="0.9" />
      <line x1="190" y1="430" x2="190" y2="112" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <g className="abszess-furunkel-form">
        <ellipse cx="190" cy="250" rx="26" ry="58" fill={F.kupferHell} stroke={F.linie} strokeWidth="2.5" />
        <circle cx="190" cy="176" r="13" fill={F.kupferHell} stroke={F.linie} strokeWidth="2.5" />
      </g>
      <line x1="190" y1="300" x2="190" y2="112" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />

      {/* Abszess */}
      <path d="M410 200 Q530 116 650 200 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <ellipse cx="530" cy="370" rx="122" ry="96" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <g className="abszess-eiter-form">
        <ellipse cx="530" cy="370" rx="94" ry="70" fill={F.kupferHell} stroke={F.linie} strokeWidth="2.5" />
      </g>

      <Etikett x={190} y={70} anker="middle">
        Furunkel
      </Etikett>
      <Unterzeile x={190} y={100} anker="middle">
        am Haarbalg
      </Unterzeile>
      <Etikett x={530} y={70} anker="middle">
        Abszess
      </Etikett>
      <Unterzeile x={530} y={100} anker="middle">
        tiefer, mit Kapsel
      </Unterzeile>

      <Folge ab={2.4}>
        <Etikett x={360} y={630} anker="middle" farbe={F.kupferHell}>
          Eiter
        </Etikett>
        <Zeiger von={[330, 610]} nach={[196, 270]} />
        <Zeiger von={[390, 610]} nach={[500, 390]} />
      </Folge>
    </Zeichnung>
  );
}
