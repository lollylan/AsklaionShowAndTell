import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Körper von vorn mit den häufigsten Ausgangsorten einer Sepsis: Lunge, Bauch, Harnwege, Wunde.
// In Bewegung erscheinen erst die Herde, danach färbt sich der ganze Rumpf – die Entzündung
// erfasst den Körper.

const S = 0.78;
const X0 = 20;
const Y0 = 60;
/** Punkt im Körper (Koordinaten der Figur) auf die Zeichenfläche umrechnen. */
const p = (x: number, y: number): [number, number] => [Math.round(X0 + x * S), Math.round(Y0 + y * S)];

const HERDE: { ort: [number, number]; name: string; y: number }[] = [
  { ort: [278, 262], name: 'Lunge', y: 170 },
  { ort: [262, 352], name: 'Bauch', y: 280 },
  { ort: [250, 424], name: 'Harnwege', y: 390 },
  { ort: [296, 590], name: 'Wunde', y: 500 },
];

export default function Sepsis() {
  return (
    <Zeichnung titel="Körper von vorn: Eine Sepsis beginnt mit einer Infektion, am häufigsten in der Lunge, im Bauch, in den Harnwegen oder an einer Wunde. Von dort erfasst die Entzündung den ganzen Körper.">
      <g transform={`translate(${X0} ${Y0}) scale(${S})`}>
        <Koerper
          praefix="sepsis"
          rumpf={
            <Folge ab={2.6} von={0} dauer={1.6}>
              <rect x="140" y="180" width="220" height="300" fill={F.kupfer} opacity="0.8" />
            </Folge>
          }
          oben={
            <g>
              {HERDE.map(({ ort: [x, y] }, i) => (
                <Folge key={y} ab={0.4 + i * 0.5} von={0}>
                  <circle cx={x} cy={y} r="24" fill={F.kupferHell} opacity="0.5" />
                  <circle cx={x} cy={y} r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
                </Folge>
              ))}
            </g>
          }
        />
      </g>

      <Etikett x={690} y={90} anker="end">
        Am Anfang: eine Infektion
      </Etikett>
      {HERDE.map(({ ort: [x, y], name, y: ty }) => (
        <g key={name}>
          <Zeiger von={[470, ty - 8]} nach={p(x + 16, y)} />
          <Etikett x={484} y={ty} farbe={F.kupferHell}>
            {name}
          </Etikett>
        </g>
      ))}

      <Etikett x={690} y={610} anker="end" farbe={F.kupferHell}>
        Dann der ganze Körper
      </Etikett>
      <Unterzeile x={690} y={642} anker="end">
        Kreislauf und Organe leiden
      </Unterzeile>
    </Zeichnung>
  );
}
