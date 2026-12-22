import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Hoergeraet, Wattestaebchen } from './ohrenschmalz-teile';

// Vier Auslöser der Gehörgangsentzündung: Wasser im Ohr, Wattestäbchen, Stöpsel und Hörgeräte,
// empfindliche Haut und Diabetes. In Bewegung erscheinen sie nacheinander.

const A = 190;
const B = 530;
const R1 = 160;
const R2 = 450;

export default function GehoergangsentzuendungUrsachen() {
  return (
    <Zeichnung titel="Vier Auslöser einer Gehörgangsentzündung: Wasser, das nach Schwimmen oder Duschen im Ohr stehen bleibt; Wattestäbchen, die die Haut verletzen; Ohrstöpsel, Kopfhörer und Hörgeräte, die den Gehörgang feucht halten; und empfindliche Haut bei Ekzem, Schuppenflechte oder Diabetes.">
      {/* Wasser */}
      <Folge ab={0.2}>
        <path d={`M${A} ${R1 - 70} C${A} ${R1 - 70} ${A - 34} ${R1 - 24} ${A - 34} ${R1 - 6} A34 34 0 0 0 ${A + 34} ${R1 - 6} C${A + 34} ${R1 - 24} ${A} ${R1 - 70} ${A} ${R1 - 70} Z`} {...KONTUR} fill={F.petrolHell} />
        {[44, 66].map((dy) => (
          <path key={dy} d={`M${A - 84} ${R1 + dy} q14 -12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0`} {...KONTUR} stroke={F.leise} />
        ))}
        <Etikett x={A} y={R1 + 116} anker="middle" farbe={F.kupferHell}>
          Wasser im Ohr
        </Etikett>
        <Unterzeile x={A} y={R1 + 146} anker="middle">
          Schwimmen, Duschen
        </Unterzeile>
      </Folge>

      {/* Wattestäbchen */}
      <Folge ab={1.2}>
        <g transform={`translate(${B + 86} ${R1}) rotate(-28) scale(0.72)`}>
          <Wattestaebchen x={0} y={0} />
        </g>
        <Etikett x={B} y={R1 + 116} anker="middle">
          Wattestäbchen
        </Etikett>
        <Unterzeile x={B} y={R1 + 146} anker="middle">
          verletzen die Haut
        </Unterzeile>
      </Folge>

      {/* Stöpsel und Hörgerät */}
      <Folge ab={2.2}>
        <path d={`M${A - 92} ${R2 - 26} C${A - 60} ${R2 - 40} ${A - 40} ${R2 - 30} ${A - 34} ${R2} C${A - 40} ${R2 + 30} ${A - 60} ${R2 + 40} ${A - 92} ${R2 + 26} Z`} {...KONTUR} fill={F.kupferHell} />
        <g transform={`translate(${A + 52} ${R2 + 6})`}>
          <Hoergeraet />
        </g>
        <Etikett x={A} y={R2 + 116} anker="middle">
          Stöpsel, Hörgerät
        </Etikett>
        <Unterzeile x={A} y={R2 + 146} anker="middle">
          halten das Ohr feucht
        </Unterzeile>
      </Folge>

      {/* Empfindliche Haut */}
      <Folge ab={3.2}>
        <rect x={B - 76} y={R2 - 50} width="152" height="100" rx="14" {...KONTUR} fill={F.petrolHell} />
        {[
          [-40, -18, 16],
          [10, 12, 22],
          [44, -22, 12],
          [-28, 24, 10],
        ].map(([dx, dy, r]) => (
          <circle key={dx} cx={B + dx} cy={R2 + dy} r={r} fill={F.kupfer} opacity="0.9" />
        ))}
        <Etikett x={B} y={R2 + 116} anker="middle">
          Empfindliche Haut
        </Etikett>
        <Unterzeile x={B} y={R2 + 146} anker="middle">
          Ekzem, Diabetes
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={684} anker="middle">
        Ohrenschmalz schützt die Haut im Gehörgang
      </Unterzeile>
    </Zeichnung>
  );
}
