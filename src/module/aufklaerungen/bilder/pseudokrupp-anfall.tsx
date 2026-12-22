import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Nummer } from './keuchhusten-teile';

// Verhalten im Pseudokrupp-Anfall in vier Schritten: ruhig bleiben, Kind aufrecht halten,
// kühle Luft, Kortison-Zäpfchen falls verordnet. Unten der Hinweis auf den Notruf.
// In Bewegung erscheinen die Schritte nacheinander.

const A = 190;
const B = 530;
const R1 = 170;
const R2 = 462;

export default function PseudokruppAnfall() {
  return (
    <Zeichnung titel="Vier Schritte im Pseudokrupp-Anfall: erstens ruhig bleiben und das Kind beruhigen, zweitens das Kind aufrecht auf den Arm oder Schoß nehmen, drittens kühle Luft am offenen Fenster, viertens das Kortison-Zäpfchen geben, wenn es verordnet wurde. Bei schwerer Atemnot den Notruf 112 rufen.">
      {/* 1 Ruhig bleiben: Erwachsener hält Kind */}
      <Folge ab={0.2}>
        <Nummer x={A - 130} y={R1 - 90} n={1} />
        <circle cx={A - 22} cy={R1 - 30} r="42" {...KONTUR} fill={F.creme} />
        <circle cx={A + 36} cy={R1 + 14} r="28" {...KONTUR} fill={F.creme} />
        <path d={`M${A - 74} ${R1 + 78} C${A - 70} ${R1 + 26} ${A - 30} ${R1 + 14} ${A - 4} ${R1 + 22} C${A + 30} ${R1 + 50} ${A + 70} ${R1 + 50} ${A + 86} ${R1 + 78} Z`} {...KONTUR} fill={F.petrolHell} />
        <path d={`M${A - 52} ${R1 + 62} C${A - 10} ${R1 + 78} ${A + 40} ${R1 + 74} ${A + 70} ${R1 + 54}`} {...KONTUR} />
        <Etikett x={A} y={R1 + 126} anker="middle">
          Ruhig bleiben
        </Etikett>
        <Unterzeile x={A} y={R1 + 156} anker="middle">
          Kind beruhigen
        </Unterzeile>
      </Folge>

      {/* 2 Aufrecht */}
      <Folge ab={1.4}>
        <Nummer x={B - 130} y={R1 - 90} n={2} />
        <circle cx={B - 20} cy={R1 - 44} r="28" {...KONTUR} fill={F.creme} />
        <rect x={B - 48} y={R1 - 10} width="56" height="86" rx="24" {...KONTUR} fill={F.petrolHell} />
        <Pfeil d={`M${B + 60} ${R1 + 70} L${B + 60} ${R1 - 60}`} farbe={F.kupferHell} breite={7} />
        <Etikett x={B} y={R1 + 126} anker="middle">
          Aufrecht halten
        </Etikett>
        <Unterzeile x={B} y={R1 + 156} anker="middle">
          auf Arm oder Schoß
        </Unterzeile>
      </Folge>

      {/* 3 Kühle Luft: Fenster */}
      <Folge ab={2.6}>
        <Nummer x={A - 130} y={R2 - 90} n={3} />
        <rect x={A - 20} y={R2 - 80} width="110" height="150" rx="6" {...KONTUR} fill={F.petrol} />
        <path d={`M${A + 35} ${R2 - 80} L${A + 35} ${R2 + 70} M${A - 20} ${R2 - 5} L${A + 90} ${R2 - 5}`} {...KONTUR} strokeWidth="3" />
        {[-40, 0, 40].map((dy) => (
          <path key={dy} d={`M${A - 30} ${R2 + dy - 5} q-16 -12 -32 0 t-32 0`} {...KONTUR} stroke={F.leise} />
        ))}
        <Fluss d={`M${A - 20} ${R2 - 5} L${A - 100} ${R2 - 5}`} farbe={F.linie} breite={7} dauer={1.6} ab={2.8} />
        <Etikett x={A} y={R2 + 126} anker="middle">
          Kühle Luft
        </Etikett>
        <Unterzeile x={A} y={R2 + 156} anker="middle">
          am offenen Fenster
        </Unterzeile>
      </Folge>

      {/* 4 Zäpfchen */}
      <Folge ab={3.8}>
        <Nummer x={B - 130} y={R2 - 90} n={4} />
        <g transform={`rotate(-28 ${B} ${R2})`}>
          <path d={`M${B - 62} ${R2 + 24} L${B + 14} ${R2 + 24} Q${B + 78} ${R2} ${B + 14} ${R2 - 24} L${B - 62} ${R2 - 24} Q${B - 76} ${R2} ${B - 62} ${R2 + 24} Z`} {...KONTUR} fill={F.kupferHell} />
        </g>
        <Etikett x={B} y={R2 + 126} anker="middle">
          Zäpfchen geben
        </Etikett>
        <Unterzeile x={B} y={R2 + 156} anker="middle">
          wenn verordnet
        </Unterzeile>
      </Folge>

      <Etikett x={360} y={684} anker="middle" farbe={F.kupferHell}>
        Schwere Atemnot: Notruf 112
      </Etikett>
    </Zeichnung>
  );
}
