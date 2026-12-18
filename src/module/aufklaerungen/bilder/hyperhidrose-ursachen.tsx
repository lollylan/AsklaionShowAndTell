import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Figur } from './hyperhidrose-teile';

/** Primär (bestimmte Stellen, ohne andere Krankheit) und sekundär (Folge von etwas anderem). */
export default function HyperhidroseUrsachen() {
  return (
    <Zeichnung titel="Zwei Figuren: links schwitzt jemand nur an Achseln, Händen und Füßen, ohne andere Krankheit dahinter; rechts schwitzt jemand am ganzen Körper als Folge von etwas anderem. Darunter der Hinweis: nächtliches Schwitzen mit Fieber oder Gewichtsverlust abklären">
      <g transform="translate(180 150) scale(0.62)">
        <Figur stellen={['achseln', 'haende', 'fuesse']} />
      </g>
      <Folge ab={1}>
        <g transform="translate(540 150) scale(0.62)">
          <Figur stellen={['stirn', 'achseln', 'haende', 'fuesse', 'koerper']} />
        </g>
      </Folge>

      <Etikett x={180} y={70} anker="middle">
        Ohne andere Krankheit
      </Etikett>
      <Unterzeile x={180} y={104} anker="middle">
        an bestimmten Stellen
      </Unterzeile>
      <Etikett x={540} y={70} anker="middle">
        Als Folge
      </Etikett>
      <Unterzeile x={540} y={104} anker="middle">
        oft am ganzen Körper
      </Unterzeile>

      <Folge ab={2.2}>
        <rect x="60" y="580" width="600" height="104" rx="20" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={624} anker="middle" farbe={F.kupferHell}>
          Nachts mit Fieber
        </Etikett>
        <Unterzeile x={360} y={660} anker="middle">
          oder Gewichtsverlust: abklären
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
