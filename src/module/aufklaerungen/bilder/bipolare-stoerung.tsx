import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Stimmung über die Zeit: ein ausgeglichenes Band in der Mitte, darüber die Manie und die
// leichtere Hypomanie, darunter die Depression. In Bewegung zeichnet sich die Kurve von links.

const KURVE =
  'M60 370 L90 370 C120 370 130 170 170 170 C210 170 220 370 255 370 L365 370 C400 370 410 560 460 560 C510 560 520 370 555 370 L570 370 C590 370 595 270 618 270 C641 270 646 370 666 370 L680 370';

export default function BipolareStoerung() {
  return (
    <Zeichnung titel="Stimmungskurve über die Zeit: Aus der ausgeglichenen Mitte schlägt die Stimmung erst weit nach oben aus, das ist die Manie. Nach einer ausgeglichenen Zeit folgt ein tiefes, längeres Tal, die Depression, später ein kleinerer Ausschlag nach oben, die Hypomanie.">
      {/* ausgeglichener Bereich */}
      <rect x="60" y="330" width="620" height="80" rx="10" fill={F.petrol} opacity="0.55" />

      {/* Flächen der Phasen */}
      <path d="M96 330 C122 300 132 170 170 170 C208 170 218 300 246 330 Z" fill={F.kupfer} opacity="0.3" />
      <path d="M374 410 C402 440 412 560 460 560 C508 560 518 440 546 410 Z" fill={F.kupfer} opacity="0.3" />

      <Wachsen d={KURVE} farbe={F.linie} breite={7} dauer={5} ab={0.4} />

      <Etikett x={170} y={104} anker="middle" farbe={F.kupferHell}>
        Manie
      </Etikett>
      <Unterzeile x={170} y={136} anker="middle">
        krankhaftes Hoch
      </Unterzeile>

      <Unterzeile x={324} y={316} anker="middle">
        ausgeglichen
      </Unterzeile>

      <Etikett x={460} y={612} anker="middle" farbe={F.kupferHell}>
        Depression
      </Etikett>
      <Unterzeile x={460} y={644} anker="middle">
        oft länger
      </Unterzeile>

      <Etikett x={600} y={204} anker="middle">
        Hypomanie
      </Etikett>
      <Unterzeile x={600} y={236} anker="middle">
        leichtes Hoch
      </Unterzeile>

      <line x1="60" y1="690" x2="660" y2="690" stroke={F.leise} strokeWidth="3" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <Unterzeile x={60} y={676}>
        Zeit
      </Unterzeile>
    </Zeichnung>
  );
}
