import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Tollwut: Wann wird geimpft? Drei Zeilen – Hund oder Katze von hier (meist keine Impfung),
// Fledermaus (sofort kommen), Biss im Ausland oder durch ein Tier aus dem Ausland (sofort
// kommen). In Bewegung erscheinen die Zeilen nacheinander.

const X = 120;
const ZEILEN = [200, 390, 580];

function Kreis({ y, farbe = F.petrol }: { y: number; farbe?: string }) {
  return <circle cx={X} cy={y} r="62" fill={farbe} stroke={F.linie} strokeWidth="4" />;
}

export default function TierbissTollwut() {
  const [a, b, c] = ZEILEN;
  return (
    <Zeichnung titel="Tollwut: Nach dem Biss eines Hundes oder einer Katze, die immer in Deutschland gelebt hat, ist meist keine Impfung nötig. Nach Kontakt mit einer Fledermaus, nach einem Biss im Ausland oder durch ein Tier aus dem Ausland sofort die Wunde waschen und am selben Tag zum Arzt.">
      <Etikett x={360} y={76} anker="middle">
        Tollwut: Wann wird geimpft?
      </Etikett>

      {/* Pfote */}
      <Kreis y={a} />
      <g fill={F.creme}>
        <path d={`M${X} ${a - 4} C${X - 34} ${a - 4} ${X - 34} ${a + 36} ${X} ${a + 32} C${X + 34} ${a + 36} ${X + 34} ${a - 4} ${X} ${a - 4} Z`} />
        <ellipse cx={X - 32} cy={a - 12} rx="9" ry="12" />
        <ellipse cx={X - 12} cy={a - 30} rx="9" ry="12" />
        <ellipse cx={X + 12} cy={a - 30} rx="9" ry="12" />
        <ellipse cx={X + 32} cy={a - 12} rx="9" ry="12" />
      </g>
      <Etikett x={210} y={a - 22}>
        Hund oder Katze von hier
      </Etikett>
      <Unterzeile x={210} y={a + 10}>
        Deutschland ist tollwutfrei
      </Unterzeile>
      <Unterzeile x={210} y={a + 40} farbe={F.linie}>
        meist keine Impfung nötig
      </Unterzeile>

      {/* Fledermaus */}
      <Folge ab={1.2}>
        <Kreis y={b} farbe={F.tief} />
        <path
          d={`M${X} ${b - 8} C${X - 14} ${b - 26} ${X - 40} ${b - 26} ${X - 52} ${b - 6} C${X - 42} ${b - 8} ${X - 36} ${b} ${X - 34} ${b + 12} C${X - 26} ${b + 2} ${X - 16} ${b + 4} ${X - 10} ${b + 16} L${X} ${b + 28} L${X + 10} ${b + 16} C${X + 16} ${b + 4} ${X + 26} ${b + 2} ${X + 34} ${b + 12} C${X + 36} ${b} ${X + 42} ${b - 8} ${X + 52} ${b - 6} C${X + 40} ${b - 26} ${X + 14} ${b - 26} ${X} ${b - 8} Z`}
          fill={F.kupfer}
          stroke={F.kupferHell}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d={`M${X - 8} ${b - 12} L${X - 10} ${b - 26} L${X - 2} ${b - 16} M${X + 8} ${b - 12} L${X + 10} ${b - 26} L${X + 2} ${b - 16}`} fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" strokeLinejoin="round" />
        <Etikett x={210} y={b - 22}>
          Fledermaus
        </Etikett>
        <Unterzeile x={210} y={b + 10}>
          kann das Virus tragen
        </Unterzeile>
        <Unterzeile x={210} y={b + 40} farbe={F.kupferHell}>
          sofort kommen, auch nach Kratzer
        </Unterzeile>
      </Folge>

      {/* Weltkugel */}
      <Folge ab={2.4}>
        <Kreis y={c} farbe={F.tief} />
        <circle cx={X} cy={c} r="38" {...KONTUR} stroke={F.kupferHell} />
        <ellipse cx={X} cy={c} rx="16" ry="38" {...KONTUR} stroke={F.kupferHell} strokeWidth="3" />
        <path d={`M${X - 38} ${c} L${X + 38} ${c} M${X - 32} ${c - 20} L${X + 32} ${c - 20} M${X - 32} ${c + 20} L${X + 32} ${c + 20}`} stroke={F.kupferHell} strokeWidth="3" />
        <Etikett x={210} y={c - 22}>
          Biss im Ausland
        </Etikett>
        <Unterzeile x={210} y={c + 10}>
          oder Tier aus dem Ausland
        </Unterzeile>
        <Unterzeile x={210} y={c + 40} farbe={F.kupferHell}>
          waschen, am selben Tag zum Arzt
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
