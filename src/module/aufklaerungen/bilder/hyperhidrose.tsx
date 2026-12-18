import { Etikett, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Figur } from './hyperhidrose-teile';

/** Figur mit den typischen Stellen der Hyperhidrose: Stirn, Achseln, Hände, Füße. */
export default function Hyperhidrose() {
  return (
    <Zeichnung titel="Stehende Figur von vorn mit Schweißtropfen an den typischen Stellen: Stirn, Achseln, Handflächen und Fußsohlen, jeweils auf beiden Seiten">
      <g transform="translate(360 40)">
        <Folge ab={0.3}>
          <Figur stellen={['stirn', 'achseln', 'haende', 'fuesse']} klasse="hyperhidrose-tropfen" />
        </Folge>
      </g>

      <Etikett x={40} y={90}>
        Stirn
      </Etikett>
      <Zeiger von={[110, 82]} nach={[336, 76]} />

      <Etikett x={680} y={190} anker="end">
        Achseln
      </Etikett>
      <Zeiger von={[580, 200]} nach={[432, 256]} />

      <Etikett x={40} y={430}>
        Hände
      </Etikett>
      <Zeiger von={[124, 440]} nach={[226, 452]} />

      <Etikett x={680} y={640} anker="end">
        Füße
      </Etikett>
      <Zeiger von={[612, 650]} nach={[436, 672]} />

      <Unterzeile x={40} y={640}>
        auf beiden
      </Unterzeile>
      <Unterzeile x={40} y={668}>
        Seiten gleich
      </Unterzeile>
    </Zeichnung>
  );
}
