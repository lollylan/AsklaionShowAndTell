import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Netzhautmitte im Schnitt, zweimal untereinander: oben die trockene Form mit Ablagerungen unter
// der Netzhaut, unten die feuchte Form mit neuen, undichten Äderchen, aus denen Flüssigkeit tritt.

const X0 = 40;
const X1 = 680;
const SINNESZELLEN = Array.from({ length: 31 }, (_, i) => X0 + 20 + i * 20);

/** Schichten: Netzhaut mit Sinneszellen, Pigmentschicht, Aderhaut. `luecken`: x-Bereiche ohne Zellen. */
function Schichten({ y, luecken = [] }: { y: number; luecken?: [number, number][] }) {
  const frei = (x: number) => luecken.some(([a, b]) => x > a && x < b);
  return (
    <g>
      <rect x={X0} y={y} width={X1 - X0} height="70" rx="8" fill={F.petrolHell} />
      <g stroke={F.creme} strokeWidth="5" strokeLinecap="round">
        {SINNESZELLEN.map((x) => (
          <path key={x} d={`M${x} ${y + 18} L${x} ${y + 60}`} opacity={frei(x) ? 0.15 : 1} />
        ))}
      </g>
      <rect x={X0} y={y + 70} width={X1 - X0} height="12" fill={F.leise} />
      <rect x={X0} y={y + 82} width={X1 - X0} height="50" rx="8" fill={F.petrol} />
      <g fill={F.petrolDunkel}>
        {[90, 200, 310, 420, 530, 640].map((x) => (
          <ellipse key={x} cx={x} cy={y + 108} rx="26" ry="12" />
        ))}
      </g>
    </g>
  );
}

const Y_TROCKEN = 160;
const Y_FEUCHT = 470;
const DRUSEN = [200, 380, 540];
const GEFAESSE = [270, 470];

/** Trockene und feuchte Makuladegeneration im Vergleich. */
export default function MakuladegenerationFormen() {
  return (
    <Zeichnung titel="Die Netzhautmitte im Schnitt, zweimal: oben die trockene Form, bei der sich Ablagerungen unter der Netzhaut sammeln und darüber Sinneszellen zugrunde gehen; unten die feuchte Form, bei der neue, undichte Äderchen aus der Aderhaut in die Netzhaut wachsen und Flüssigkeit austritt">
      <Etikett x={X0} y={78}>
        Trockene Form
      </Etikett>
      <Unterzeile x={X0} y={112}>
        Ablagerungen, Sinneszellen schwinden
      </Unterzeile>
      <Schichten y={Y_TROCKEN} luecken={DRUSEN.map((x) => [x - 34, x + 34])} />
      {DRUSEN.map((x, i) => (
        <Folge key={x} ab={0.6 + i * 0.6} von={0}>
          <ellipse cx={x} cy={Y_TROCKEN + 70} rx="36" ry="18" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        </Folge>
      ))}

      <Etikett x={X0} y={388} farbe={F.kupferHell}>
        Feuchte Form
      </Etikett>
      <Unterzeile x={X0} y={422}>
        neue Äderchen, undicht
      </Unterzeile>
      <Schichten y={Y_FEUCHT} luecken={GEFAESSE.map((x) => [x - 20, x + 70])} />
      {GEFAESSE.map((x) => (
        <g key={x}>
          <Folge ab={3.4} von={0} dauer={1.6}>
            <ellipse cx={x + 26} cy={Y_FEUCHT + 34} rx="56" ry="24" fill={F.kupferHell} opacity="0.75" />
          </Folge>
          <Wachsen d={`M${x} ${Y_FEUCHT + 108} C${x} ${Y_FEUCHT + 70} ${x + 30} ${Y_FEUCHT + 50} ${x + 20} ${Y_FEUCHT + 20}`} farbe={F.kupfer} breite={7} dauer={1.6} ab={2} />
          <Wachsen d={`M${x + 8} ${Y_FEUCHT + 80} C${x + 30} ${Y_FEUCHT + 70} ${x + 50} ${Y_FEUCHT + 56} ${x + 56} ${Y_FEUCHT + 30}`} farbe={F.kupfer} breite={6} dauer={1.4} ab={2.4} />
        </g>
      ))}

      <Unterzeile x={360} y={680} anker="middle" farbe={F.linie}>
        Netzhautmitte im Schnitt
      </Unterzeile>
    </Zeichnung>
  );
}
