import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Übungstreppe: vom Leichten zum Schweren, Stufe für Stufe. Geschaffte Stufen tragen ein
// Häkchen, oben steht das Ziel. In Bewegung erscheinen die Stufen nacheinander.

const STUFEN = [
  { x: 90, h: 80 },
  { x: 225, h: 160 },
  { x: 360, h: 240 },
  { x: 495, h: 320 },
];
const BODEN = 500;

export default function ZwangsstoerungSelbst() {
  return (
    <Zeichnung
      spiegelbar
      titel="Treppe mit vier Stufen: Geübt wird Schritt für Schritt, von einer leichten Übung bis zur schweren. Die ersten Stufen sind schon geschafft. Angehörige machen bei den Zwängen nicht mit, sondern unterstützen beim Üben."
    >
      <Etikett x={360} y={72} anker="middle">
        Schritt für Schritt üben
      </Etikett>
      <Unterzeile x={360} y={104} anker="middle">
        regelmäßig, auch zwischen den Stunden
      </Unterzeile>

      {STUFEN.map((s, i) => (
        <Folge key={s.x} ab={0.5 + i * 0.8}>
          <rect
            x={s.x}
            y={BODEN - s.h}
            width="135"
            height={s.h}
            fill={i < 2 ? F.petrolHell : F.petrol}
            stroke={F.linie}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {i < 2 && (
            <g className="zeichnung__aufrecht" transform={`translate(${s.x + 67} ${BODEN - s.h - 34})`}>
              <path d="M-18 0 L-5 14 L20 -16" {...KONTUR} strokeWidth="6" />
            </g>
          )}
        </Folge>
      ))}
      {/* Ziel: Fahne auf der obersten Stufe */}
      <Folge ab={3.8} von={0}>
        <path d="M562 180 L562 118" {...KONTUR} />
        <path d="M562 120 L606 134 L562 150 Z" fill={F.kupfer} stroke={F.kupfer} strokeWidth="3" strokeLinejoin="round" />
      </Folge>

      <Unterzeile x={157} y={536} anker="middle">
        leicht
      </Unterzeile>
      <Unterzeile x={562} y={536} anker="middle">
        schwer
      </Unterzeile>

      <Etikett x={360} y={618} anker="middle" farbe={F.kupferHell}>
        Angehörige: nicht mitmachen
      </Etikett>
      <Unterzeile x={360} y={652} anker="middle">
        lieber beim Üben unterstützen
      </Unterzeile>
    </Zeichnung>
  );
}
