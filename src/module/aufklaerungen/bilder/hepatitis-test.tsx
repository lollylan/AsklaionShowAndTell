import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Spritze } from './stoffwechsel-blut-teile';

/** Bluttest auf B und C (im Check-up ab 35 einmal enthalten) und Impfung gegen B. */
export default function HepatitisTest() {
  return (
    <Zeichnung titel="Links ein Blutröhrchen: Bluttest auf Hepatitis B und C, einmal im Check-up ab 35. Rechts eine Spritze: Impfung gegen Hepatitis B, für Kinder und bei erhöhtem Risiko. Unten: gegen Hepatitis C gibt es keine Impfung">
      {/* Bluttest */}
      <rect x="40" y="60" width="300" height="470" rx="26" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform="translate(190 230)">
        <rect x="-30" y="-130" width="60" height="30" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-24 -100 L-24 90 A24 24 0 0 0 24 90 L24 -100" {...KONTUR} fill={F.creme} fillOpacity="0.15" />
        <g className="hepatitis-test-blut">
          <path d="M-20 -30 L-20 90 A20 20 0 0 0 20 90 L20 -30 Z" fill={F.kupfer} />
        </g>
        <rect x="-24" y="-60" width="48" height="22" fill={F.creme} fillOpacity="0.8" />
      </g>
      <Etikett x={190} y={420} anker="middle">
        Bluttest
      </Etikett>
      <Unterzeile x={190} y={456} anker="middle">
        auf B und C
      </Unterzeile>
      <Unterzeile x={190} y={488} anker="middle">
        im Check-up ab 35
      </Unterzeile>

      {/* Impfung */}
      <Folge ab={1.8}>
        <rect x="380" y="60" width="300" height="470" rx="26" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <g transform="translate(530 230) rotate(-45)">
          <g className="hepatitis-test-spritze">
            <Spritze />
          </g>
        </g>
        <Etikett x={530} y={420} anker="middle">
          Impfung
        </Etikett>
        <Unterzeile x={530} y={456} anker="middle">
          gegen Hepatitis B
        </Unterzeile>
        <Unterzeile x={530} y={488} anker="middle">
          Kinder und bei Risiko
        </Unterzeile>
      </Folge>

      <Folge ab={3.0}>
        <Etikett x={360} y={616} anker="middle" farbe={F.kupferHell}>
          Gegen Hepatitis C keine Impfung
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
