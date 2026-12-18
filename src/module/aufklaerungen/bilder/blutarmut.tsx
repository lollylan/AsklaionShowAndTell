import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Blutkoerperchen, Herz } from './stoffwechsel-blut-teile';

const OBEN = 235;
const UNTEN = 485;
const VIELE = [200, 260, 320, 380, 440, 500];
const WENIGE = [230, 370, 500];

/** Ader zwischen Lunge und Organ mit Blutkörperchen. */
function Ader({ y, zellen, blass }: { y: number; zellen: number[]; blass: boolean }) {
  return (
    <g>
      <rect x="150" y={y - 36} width="420" height="72" fill={F.petrolHell} fillOpacity="0.2" />
      <path d={`M150 ${y - 36} L570 ${y - 36} M150 ${y + 36} L570 ${y + 36}`} {...KONTUR} />
      <Fluss d={`M160 ${y} L560 ${y}`} farbe={F.creme} breite={6} dauer={blass ? 2.4 : 1.2} />
      {zellen.map((x) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <Blutkoerperchen r={blass ? 22 : 25} blass={blass} />
        </g>
      ))}
    </g>
  );
}

/** Lunge aus zwei Flügeln, Mitte (0, 0). */
function Lunge() {
  return (
    <g>
      <path d="M-8 -90 L-8 -40 M8 -90 L8 -40" {...KONTUR} />
      <path d="M-10 -40 C-30 -70 -70 -60 -76 -10 C-82 40 -70 90 -30 90 C-12 90 -10 70 -10 50 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M10 -40 C30 -70 70 -60 76 -10 C82 40 70 90 30 90 C12 90 10 70 10 50 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

/** Blutarmut: oben viele kräftige rote Blutkörperchen, unten wenige blasse – weniger Sauerstoff kommt an. */
export default function Blutarmut() {
  return (
    <Zeichnung titel="Zwei Adern von der Lunge zu den Organen. Oben gesund: viele kräftig rote Blutkörperchen tragen mit dem Hämoglobin Sauerstoff. Unten bei Blutarmut: wenige, blasse Blutkörperchen, weniger Sauerstoff kommt an">
      <g transform="translate(80 360)">
        <Lunge />
      </g>
      <Unterzeile x={80} y={500} anker="middle" farbe={F.linie}>
        Lunge
      </Unterzeile>
      <g transform="translate(640 360)">
        <Herz />
      </g>
      <Unterzeile x={640} y={450} anker="middle" farbe={F.linie}>
        Organe
      </Unterzeile>

      <Etikett x={360} y={170} anker="middle">
        Gesund
      </Etikett>
      <Ader y={OBEN} zellen={VIELE} blass={false} />
      <Zeiger von={[360, 318]} nach={[380, 258]} />
      <Unterzeile x={360} y={346} anker="middle">
        Hämoglobin trägt Sauerstoff
      </Unterzeile>

      <Etikett x={360} y={420} anker="middle" farbe={F.kupferHell}>
        Blutarmut
      </Etikett>
      <Ader y={UNTEN} zellen={WENIGE} blass />
      <Unterzeile x={360} y={566} anker="middle">
        weniger Sauerstoff kommt an
      </Unterzeile>
    </Zeichnung>
  );
}
