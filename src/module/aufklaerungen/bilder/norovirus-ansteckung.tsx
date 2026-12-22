import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Hand } from './haut-infekte-teile';
import { Teller } from './ced-teile';
import { Virus } from './infekte-darm-keime-teile';

// Drei Wege der Ansteckung: über die Hände, über Tröpfchen beim Erbrechen, über Lebensmittel.
// Darunter: Schon sehr wenige Viren genügen.

const SPALTEN = [130, 360, 590];
const Y = 230;

export default function NorovirusAnsteckung() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Wie Noroviren übertragen werden: meist über die Hände nach Kontakt mit Toilette oder Türklinke, über feinste Tröpfchen beim Erbrechen und seltener über Lebensmittel wie Salat, Muscheln oder Wasser. Schon sehr wenige Viren genügen.">
      <Etikett x={360} y={70} anker="middle">
        So stecken Sie sich an
      </Etikett>

      {/* Hand mit Viren */}
      <g transform={`translate(${a + 4} ${Y}) scale(1.3)`}>
        <Hand />
      </g>
      <Virus x={a - 8} y={Y + 34} r={10} />
      <Virus x={a + 30} y={Y + 8} r={8} />
      <Virus x={a - 30} y={Y - 44} r={7} />

      <Folge ab={1.0}>
        {/* Kopf von der Seite, Tröpfchen nach rechts */}
        <circle cx={b - 46} cy={Y - 10} r="52" {...KONTUR} fill={F.creme} />
        <circle cx={b - 30} cy={Y - 26} r="6" fill={F.tief} />
        <ellipse cx={b - 2} cy={Y + 10} rx="9" ry="13" fill={F.tief} />
        <g fill={F.kupferHell}>
          {[
            [26, 2, 6],
            [48, -14, 5],
            [52, 22, 5],
            [74, 4, 6],
            [84, -30, 4],
            [92, 34, 4],
          ].map(([dx, dy, r]) => (
            <circle key={`${dx}-${dy}`} cx={b + dx} cy={Y + 10 + dy} r={r} />
          ))}
        </g>
        <Fluss d={`M${b + 12} ${Y + 10} L${b + 100} ${Y + 10}`} farbe={F.kupferHell} breite={6} dauer={1.2} ab={1.2} />
      </Folge>

      <Folge ab={2.0}>
        <g transform={`translate(${c} ${Y}) scale(0.92)`}>
          <Teller>
            <path d="M-30 6 Q-34 -24 -6 -26 Q0 -40 16 -28 Q38 -26 32 0 Q40 22 14 26 Q-6 38 -18 24 Q-34 22 -30 6 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          </Teller>
        </g>
        <Virus x={c + 6} y={Y - 2} r={8} />
      </Folge>

      <Etikett x={a} y={Y + 150} anker="middle" farbe={F.kupferHell}>
        Hände
      </Etikett>
      <Unterzeile x={a} y={Y + 180} anker="middle">
        Toilette, Türklinke
      </Unterzeile>
      <Etikett x={b} y={Y + 150} anker="middle">
        Erbrechen
      </Etikett>
      <Unterzeile x={b} y={Y + 180} anker="middle">
        Tröpfchen in der Luft
      </Unterzeile>
      <Etikett x={c} y={Y + 150} anker="middle">
        Lebensmittel
      </Etikett>
      <Unterzeile x={c} y={Y + 180} anker="middle">
        Salat, Muscheln
      </Unterzeile>

      <Folge ab={3.0}>
        <rect x="90" y="520" width="540" height="130" rx="24" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="3" />
        <Virus x={150} y={572} r={12} />
        <Virus x={190} y={604} r={9} />
        <Virus x={128} y={612} r={8} />
        <Etikett x={236} y={578} farbe={F.kupferHell}>
          Sehr wenige Viren genügen
        </Etikett>
        <Unterzeile x={236} y={612}>
          Schutz hält nur kurz, keine Impfung
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
