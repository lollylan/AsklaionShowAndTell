import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Trinken über den Tag verteilt: sechs Gläser vom Morgen bis zum Abend, die sich in Bewegung
// nacheinander füllen. Darunter der Hinweis auf Mehrbedarf und auf eigene Trinkmengen.

const GLAESER = [85, 195, 305, 415, 525, 635];
const OBEN = 250;

function Glas({ x, voll }: { x: number; voll: boolean }) {
  return (
    <g>
      {voll && <path d={`M${x - 31} ${OBEN + 34} L${x + 31} ${OBEN + 34} L${x + 25} ${OBEN + 116} L${x - 25} ${OBEN + 116} Z`} fill={F.petrolHell} />}
      <path d={`M${x - 34} ${OBEN} L${x + 34} ${OBEN} L${x + 26} ${OBEN + 120} L${x - 26} ${OBEN + 120} Z`} {...KONTUR} />
    </g>
  );
}

export default function MangelernaehrungImAlterTrinken() {
  return (
    <Zeichnung titel="Trinken über den Tag verteilen: vom Morgen bis zum Abend immer wieder ein Glas, zusammen rund anderthalb Liter. Nicht auf den Durst warten. Bei Hitze, Fieber oder Durchfall mehr, bei Herz- oder Nierenschwäche die besprochene Menge.">
      <Etikett x={360} y={80} anker="middle">
        Über den Tag verteilt
      </Etikett>
      <Unterzeile x={360} y={112} anker="middle">
        rund 1,5 Liter Getränke
      </Unterzeile>

      {/* Tagesbogen */}
      <Pfeil d="M70 200 Q360 130 650 200" farbe={F.leise} breite={4} />
      <circle cx="70" cy="200" r="16" fill={F.kupferHell} />
      <path d="M664 184 a18 18 0 1 0 12 30 a14 14 0 0 1 -12 -30 Z" fill={F.leise} />

      {GLAESER.map((x) => (
        <Glas key={x} x={x} voll={false} />
      ))}
      {GLAESER.map((x, i) => (
        <Folge key={x} ab={0.5 + i * 0.8} von={0}>
          <Glas x={x} voll />
        </Folge>
      ))}

      <Etikett x={360} y={440} anker="middle">
        Nicht auf den Durst warten
      </Etikett>
      <Unterzeile x={360} y={472} anker="middle">
        Getränke sichtbar hinstellen
      </Unterzeile>

      <Etikett x={360} y={580} anker="middle" farbe={F.kupferHell}>
        Mehr bei Hitze, Fieber, Durchfall
      </Etikett>
      <Unterzeile x={360} y={612} anker="middle">
        Herz- oder Nierenschwäche:
      </Unterzeile>
      <Unterzeile x={360} y={640} anker="middle">
        die besprochene Menge
      </Unterzeile>
    </Zeichnung>
  );
}
