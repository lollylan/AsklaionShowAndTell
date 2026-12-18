import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Gesicht } from './nerven-teile';

/** Unterschied Gesichtslähmung und Schlaganfall: Beim Schlaganfall bewegt sich die Stirn meist noch. */
export default function FazialispareseSchlaganfall() {
  return (
    <Zeichnung titel="Zwei Gesichter im Vergleich: links die Lähmung des Gesichtsnervs, bei der die ganze Gesichtshälfte samt Stirn hängt; rechts ein Schlaganfall, bei dem nur der Mundwinkel hängt und die Stirn sich noch runzeln lässt, oft mit Schwäche von Arm oder Bein und Sprachstörung. Darunter: im Zweifel sofort 112">
      <Etikett x={190} y={86} anker="middle">
        Gesichtsnerv
      </Etikett>
      <Etikett x={530} y={86} anker="middle">
        Schlaganfall
      </Etikett>

      <g transform="translate(190 300) scale(0.62)">
        <Gesicht stirn auge mund>
          <Folge ab={0.8}>
            <ellipse cx="70" cy="-140" rx="78" ry="56" fill="none" stroke={F.kupfer} strokeWidth="6" strokeDasharray="14 10" />
          </Folge>
        </Gesicht>
      </g>
      <g transform="translate(530 300) scale(0.62)">
        <Gesicht mund>
          <Folge ab={1.6}>
            <ellipse cx="0" cy="-140" rx="150" ry="56" fill="none" stroke={F.petrolHell} strokeWidth="6" strokeDasharray="14 10" />
          </Folge>
        </Gesicht>
      </g>

      <Folge ab={0.8}>
        <Unterzeile x={190} y={482} anker="middle" farbe={F.kupferHell}>
          Stirn gelähmt
        </Unterzeile>
        <Unterzeile x={190} y={512} anker="middle">
          ganze Gesichtshälfte
        </Unterzeile>
      </Folge>
      <Folge ab={1.6}>
        <Unterzeile x={530} y={482} anker="middle" farbe={F.linie}>
          Stirn bewegt sich
        </Unterzeile>
        <Unterzeile x={530} y={512} anker="middle">
          oft Arm, Bein, Sprache
        </Unterzeile>
      </Folge>

      <line x1="360" y1="70" x2="360" y2="530" stroke={F.leise} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <line x1="40" y1="566" x2="680" y2="566" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Folge ab={2.6}>
        <Etikett x={360} y={626} anker="middle" farbe={F.kupferHell}>
          Unsicher? Sofort 112
        </Etikett>
        <Unterzeile x={360} y={660} anker="middle">
          Uhrzeit merken
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
