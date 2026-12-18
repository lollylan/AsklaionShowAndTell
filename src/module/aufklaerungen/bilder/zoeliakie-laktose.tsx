import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Aehre, Milchglas, Milchzucker, Schere, Zotten } from './ced-teile';
import { Verboten } from './kacheln-teile';

/** Zöliakie und Laktoseintoleranz nebeneinander: Abwehr gegen Gluten oder fehlendes Enzym. */
export default function ZoeliakieLaktose() {
  return (
    <Zeichnung titel="Links Zöliakie: Gluten aus dem Getreide bringt die Abwehr dazu, die Dünndarmschleimhaut anzugreifen, die Zotten werden flach. Rechts Laktoseintoleranz: Milchzucker aus der Milch wird nicht gespalten, weil die Schere, das Enzym Laktase, fehlt; die Schleimhaut bleibt gesund">
      <path d="M360 60 L360 660" stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />

      {/* Zöliakie */}
      <Etikett x={190} y={70} anker="middle">
        Zöliakie
      </Etikett>
      <Unterzeile x={190} y={106} anker="middle">
        Abwehr greift an
      </Unterzeile>
      <g transform="translate(190 240) scale(0.9)">
        <Aehre />
      </g>
      <Folge ab={0.8}>
        <Pfeil d="M190 340 L190 440" farbe={F.leise} breite={4} />
      </Folge>
      <g transform="translate(190 548)">
        <Zotten breite={240} hoehe={22} farbe={F.kupfer} />
        <g className="zoeliakie-laktose-gesund" opacity="0">
          <Zotten breite={240} hoehe={72} />
        </g>
      </g>
      <Folge ab={2.4}>
        <Unterzeile x={190} y={640} anker="middle" farbe={F.kupferHell}>
          Zotten werden flach
        </Unterzeile>
      </Folge>

      {/* Laktose */}
      <Etikett x={530} y={70} anker="middle">
        Laktose
      </Etikett>
      <Unterzeile x={530} y={106} anker="middle">
        Enzym fehlt
      </Unterzeile>
      <g transform="translate(530 240)">
        <Milchglas voll={0.7} />
      </g>
      <Folge ab={0.8}>
        <Pfeil d="M530 320 L530 356" farbe={F.leise} breite={4} />
      </Folge>
      <g transform="translate(476 402)">
        <Milchzucker />
      </g>
      <Folge ab={1.6}>
        <g transform="translate(584 402) scale(0.66)">
          <Schere />
          <Verboten r={66} />
        </g>
      </Folge>
      <g transform="translate(530 548)">
        <Zotten breite={240} hoehe={72} />
      </g>
      <Unterzeile x={530} y={640} anker="middle">
        Darm bleibt gesund
      </Unterzeile>
    </Zeichnung>
  );
}
