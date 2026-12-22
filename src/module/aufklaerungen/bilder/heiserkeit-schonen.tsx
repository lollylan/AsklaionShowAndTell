import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Strich } from './keuchhusten-teile';

// Vier Dinge, die bei Heiserkeit helfen: wenig sprechen, viel trinken, nicht rauchen, feuchte
// Luft. Unten: nicht flüstern, nicht räuspern. In Bewegung erscheinen sie nacheinander, der Dampf steigt.

const A = 190;
const B = 530;
const R1 = 150;
const R2 = 430;

export default function HeiserkeitSchonen() {
  return (
    <Zeichnung titel="Vier Hilfen bei Heiserkeit: wenig und in normaler Tonlage sprechen, viel trinken, nicht rauchen und feuchte Luft, zum Beispiel Inhalieren mit Wasserdampf. Außerdem nicht flüstern und sich nicht räuspern.">
      {/* Wenig sprechen */}
      <Folge ab={0.2}>
        <circle cx={A - 20} cy={R1} r="56" {...KONTUR} fill={F.creme} />
        <circle cx={A - 40} cy={R1 - 16} r="6" fill={F.petrolDunkel} />
        <circle cx={A} cy={R1 - 16} r="6" fill={F.petrolDunkel} />
        <path d={`M${A - 38} ${R1 + 22} L${A - 2} ${R1 + 22}`} stroke={F.petrolDunkel} strokeWidth="5" strokeLinecap="round" />
        <path d={`M${A + 54} ${R1 - 14} Q${A + 66} ${R1} ${A + 54} ${R1 + 14}`} {...KONTUR} stroke={F.leise} />
        <Etikett x={A} y={R1 + 106} anker="middle">
          Wenig sprechen
        </Etikett>
        <Unterzeile x={A} y={R1 + 136} anker="middle">
          in normaler Tonlage
        </Unterzeile>
      </Folge>

      {/* Viel trinken */}
      <Folge ab={1.2}>
        <path d={`M${B - 40} ${R1 - 60} L${B + 40} ${R1 - 60} L${B + 30} ${R1 + 60} L${B - 30} ${R1 + 60} Z`} {...KONTUR} fill={F.petrol} />
        <path d={`M${B - 36} ${R1 - 14} L${B + 36} ${R1 - 14} L${B + 29} ${R1 + 58} L${B - 29} ${R1 + 58} Z`} fill={F.petrolHell} />
        <Etikett x={B} y={R1 + 106} anker="middle">
          Viel trinken
        </Etikett>
        <Unterzeile x={B} y={R1 + 136} anker="middle">
          Wasser oder Tee
        </Unterzeile>
      </Folge>

      {/* Nicht rauchen */}
      <Folge ab={2.2}>
        <rect x={A - 70} y={R2 - 12} width="110" height="26" rx="4" {...KONTUR} fill={F.creme} />
        <rect x={A + 40} y={R2 - 12} width="30" height="26" rx="4" {...KONTUR} fill={F.kupferHell} />
        <path d={`M${A + 56} ${R2 - 28} c-18 -18 18 -30 0 -44`} {...KONTUR} stroke={F.leise} />
        <Strich x={A} y={R2} />
        <Etikett x={A} y={R2 + 106} anker="middle">
          Nicht rauchen
        </Etikett>
        <Unterzeile x={A} y={R2 + 136} anker="middle">
          kein Alkohol
        </Unterzeile>
      </Folge>

      {/* Feuchte Luft: Schüssel mit Dampf */}
      <Folge ab={3.2}>
        <path d={`M${B - 66} ${R2 + 6} L${B + 66} ${R2 + 6} C${B + 60} ${R2 + 56} ${B + 30} ${R2 + 64} ${B} ${R2 + 64} C${B - 30} ${R2 + 64} ${B - 60} ${R2 + 56} ${B - 66} ${R2 + 6} Z`} {...KONTUR} fill={F.petrolHell} />
        {[-30, 0, 30].map((dx) => (
          <path key={dx} d={`M${B + dx} ${R2 - 10} c-14 -16 14 -28 0 -44 c-10 -12 6 -20 0 -28`} {...KONTUR} stroke={F.leise} />
        ))}
        <Fluss d={`M${B} ${R2 - 6} L${B} ${R2 - 86}`} farbe={F.linie} breite={7} dauer={2} ab={3.4} />
        <Etikett x={B} y={R2 + 106} anker="middle">
          Feuchte Luft
        </Etikett>
        <Unterzeile x={B} y={R2 + 136} anker="middle">
          mit Dampf inhalieren
        </Unterzeile>
      </Folge>

      <Etikett x={360} y={660} anker="middle" farbe={F.kupferHell}>
        Nicht flüstern, nicht räuspern
      </Etikett>
      <Unterzeile x={360} y={692} anker="middle">
        beides strengt die Stimmlippen an
      </Unterzeile>
    </Zeichnung>
  );
}
