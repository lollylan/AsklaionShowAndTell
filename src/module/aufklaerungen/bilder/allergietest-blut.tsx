import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Roehrchen } from './allergietest';

// Bluttest auf IgE: Im Blut werden Antikörper gemessen, die zu einem Allergen passen. Unten:
// Ein erhöhter Wert ohne Beschwerden ist nur eine Sensibilisierung, erst mit Beschwerden eine Allergie.

const MX = 470;
const MY = 170;

function Antikoerper({ winkel }: { winkel: number }) {
  return (
    <g transform={`translate(${MX} ${MY}) rotate(${winkel}) translate(0 112)`}>
      <path d="M0 0 L0 -30 M0 -30 L-18 -54 M0 -30 L18 -54" {...KONTUR} strokeWidth="7" />
    </g>
  );
}

export default function AllergietestBlut() {
  const zacken = Array.from({ length: 10 }, (_, i) => {
    const w = (i * 36 * Math.PI) / 180;
    return `M${MX + 30 * Math.cos(w)} ${MY + 30 * Math.sin(w)} L${MX + 46 * Math.cos(w)} ${MY + 46 * Math.sin(w)}`;
  }).join(' ');
  return (
    <Zeichnung titel="Bluttest auf IgE: Im Blut werden Antikörper gemessen, die zu einem bestimmten Allergen passen. Ein erhöhter Wert ohne Beschwerden heißt nur Sensibilisierung. Erst ein erhöhter Wert zusammen mit Beschwerden bei Kontakt ist eine Allergie.">
      <Roehrchen x={110} y={70} hoch={200} />
      <Unterzeile x={110} y={310} anker="middle">
        Blutprobe
      </Unterzeile>
      <Pfeil d="M170 170 L300 170" farbe={F.leise} />

      <circle cx={MX} cy={MY} r="136" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <path d={zacken} stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
      <circle cx={MX} cy={MY} r="32" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      {[0, 120, 240].map((w, i) => (
        <Folge key={w} ab={0.8 + i * 0.6} von={0}>
          <Antikoerper winkel={w} />
        </Folge>
      ))}
      <Etikett x={MX} y={350} anker="middle">
        IgE-Antikörper
      </Etikett>
      <Unterzeile x={MX} y={380} anker="middle">
        passen zu einem Allergen
      </Unterzeile>

      <Folge ab={3}>
        <rect x="40" y="430" width="300" height="250" rx="18" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
        <Unterzeile x={190} y={484} anker="middle">
          Wert erhöht,
        </Unterzeile>
        <Unterzeile x={190} y={514} anker="middle">
          keine Beschwerden
        </Unterzeile>
        <Etikett x={190} y={590} anker="middle">
          Sensibilisierung
        </Etikett>
        <Unterzeile x={190} y={624} anker="middle">
          keine Allergie
        </Unterzeile>
      </Folge>
      <Folge ab={4.2}>
        <rect x="380" y="430" width="300" height="250" rx="18" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Unterzeile x={530} y={484} anker="middle">
          Wert erhöht
        </Unterzeile>
        <Unterzeile x={530} y={514} anker="middle">
          und Beschwerden
        </Unterzeile>
        <Etikett x={530} y={590} anker="middle" farbe={F.kupferHell}>
          Allergie
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
