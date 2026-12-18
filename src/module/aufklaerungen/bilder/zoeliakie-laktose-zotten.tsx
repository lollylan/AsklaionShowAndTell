import { Etikett, F, Fluss, Unterzeile, Zeichnung } from './bausteine';
import { Zotten } from './ced-teile';

/** Nährstoffe über einzelnen Zotten (x-Werte der Zotten bei 7 Stück auf 560 Breite). */
const SPALTEN = [-240, -160, -80, 0, 80, 160, 240];

/** Dünndarmschleimhaut gesund (hohe Zotten) und bei Zöliakie (flache Zotten). */
export default function ZoeliakieLaktoseZotten() {
  return (
    <Zeichnung titel="Oben gesunde Dünndarmschleimhaut mit hohen Zotten; Nährstoffe werden über die große Fläche aufgenommen. Unten bei Zöliakie: die Zotten sind flach, die Schleimhaut ist entzündet, es wird viel weniger aufgenommen">
      <Etikett x={360} y={70} anker="middle">
        gesund
      </Etikett>
      <Unterzeile x={360} y={104} anker="middle">
        hohe Zotten, viel Fläche
      </Unterzeile>
      <g transform="translate(360 330)">
        <Zotten breite={560} hoehe={150} />
        <g fill={F.kupferHell}>
          {SPALTEN.map((x) => (
            <circle key={x} cx={x - 40} cy={-150} r="8" />
          ))}
        </g>
        {SPALTEN.map((x, i) => (
          <Fluss key={x} d={`M${x} -170 L${x} -10`} farbe={F.kupferHell} breite={9} dauer={1.6} ab={0.4 + i * 0.15} />
        ))}
      </g>

      <Etikett x={360} y={430} anker="middle" farbe={F.kupferHell}>
        Zöliakie
      </Etikett>
      <Unterzeile x={360} y={464} anker="middle">
        Zotten flach, wenig Fläche
      </Unterzeile>
      <g transform="translate(360 600)">
        <Zotten breite={560} hoehe={36} farbe={F.kupfer} />
        <g className="zoeliakie-laktose-zotten-gesund" opacity="0">
          <Zotten breite={560} hoehe={100} />
        </g>
        <g fill={F.kupferHell}>
          {SPALTEN.map((x) => (
            <circle key={x} cx={x - 40} cy={-64} r="8" />
          ))}
        </g>
      </g>
    </Zeichnung>
  );
}
