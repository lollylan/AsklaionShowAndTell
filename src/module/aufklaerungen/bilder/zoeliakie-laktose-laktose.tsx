import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Milchzucker, Schere, Zotten } from './ced-teile';

/** Gasblasen im Dickdarm: Mittelpunkt und Radius. */
const BLASEN: [number, number, number][] = [
  [520, 520, 12],
  [566, 498, 16],
  [612, 526, 10],
  [544, 470, 9],
  [598, 462, 13],
];

/** Mit Laktase wird Milchzucker gespalten und aufgenommen, ohne sie vergären ihn Bakterien im Dickdarm. */
export default function ZoeliakieLaktoseLaktose() {
  return (
    <Zeichnung titel="Oben mit dem Enzym Laktase: Die Schere spaltet den Milchzucker in zwei Teile, die der Dünndarm aufnimmt. Unten fehlt die Laktase: Der Milchzucker wandert ungespalten in den Dickdarm, Bakterien vergären ihn, es entstehen Gase mit Blähungen und Durchfall">
      {/* mit Laktase */}
      <Etikett x={60} y={80}>
        mit Laktase
      </Etikett>
      <g transform="translate(130 190)">
        <Milchzucker />
      </g>
      <Folge ab={0.6}>
        <g transform="translate(260 190) scale(0.9)">
          <Schere />
        </g>
      </Folge>
      <Folge ab={1.3}>
        <g transform="translate(400 190)">
          <Milchzucker getrennt />
        </g>
        <Pfeil d="M460 190 L520 190" farbe={F.leise} breite={4} />
        <g transform="translate(600 236)">
          <Zotten breite={130} hoehe={60} anzahl={3} />
        </g>
      </Folge>
      <Unterzeile x={60} y={306}>
        wird gespalten und aufgenommen
      </Unterzeile>

      <path d="M40 350 L680 350" stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />

      {/* ohne Laktase */}
      <Etikett x={60} y={420} farbe={F.kupferHell}>
        Laktase fehlt
      </Etikett>
      <g transform="translate(130 510)">
        <Milchzucker />
      </g>
      <Folge ab={2.2}>
        <Pfeil d="M180 510 L440 510" farbe={F.leise} breite={4} />
        <Unterzeile x={310} y={490} anker="middle">
          in den Dickdarm
        </Unterzeile>
      </Folge>
      <Folge ab={3.0}>
        <rect x="470" y="420" width="200" height="170" rx="40" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        {[
          [504, 560, 20],
          [636, 566, -25],
          [574, 568, 10],
        ].map(([x, y, w]) => (
          <rect key={`${x}-${y}`} x={x - 16} y={y - 8} width="32" height="16" rx="8" transform={`rotate(${w} ${x} ${y})`} fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
        ))}
        <g className="zoeliakie-laktose-laktose-blasen">
          {BLASEN.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="none" stroke={F.kupferHell} strokeWidth="3" />
          ))}
        </g>
      </Folge>
      <Folge ab={3.8}>
        <Unterzeile x={570} y={636} anker="middle" farbe={F.kupferHell}>
          Gase, Durchfall
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
