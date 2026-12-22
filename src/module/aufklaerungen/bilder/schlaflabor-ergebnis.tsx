import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

const STUFEN: { name: string; farbe: string; deckung: number }[] = [
  { name: 'normal', farbe: F.petrolHell, deckung: 1 },
  { name: 'leicht', farbe: F.kupferHell, deckung: 1 },
  { name: 'mittel', farbe: F.kupfer, deckung: 0.75 },
  { name: 'schwer', farbe: F.kupfer, deckung: 1 },
];
const GRENZEN = ['5', '15', '30'];
const X0 = 60;
const BREITE = 150;

/** Skala der Atemaussetzer pro Stunde: unter 5 normal, bis 15 leicht, bis 30 mittel, darüber schwer. */
export default function SchlaflaborErgebnis() {
  return (
    <Zeichnung
      spiegelbar
      titel="Skala der Atemaussetzer pro Stunde Schlaf, von links nach rechts: unter 5 normal, 5 bis 15 leichte, 15 bis 30 mittelschwere, über 30 schwere Schlafapnoe. Darunter: Für die Behandlung zählt auch, wie müde man am Tag ist"
    >
      <Etikett x={360} y={130} anker="middle">
        Atemaussetzer pro Stunde
      </Etikett>
      <Unterzeile x={360} y={164} anker="middle">
        so wird das Ergebnis eingeteilt
      </Unterzeile>

      {STUFEN.map((s, i) => (
        <Folge key={s.name} ab={0.4 + i * 0.9}>
          <rect
            x={X0 + i * BREITE + 3}
            y="300"
            width={BREITE - 6}
            height="64"
            rx="12"
            fill={s.farbe}
            fillOpacity={s.deckung}
            stroke={F.linie}
            strokeWidth="3"
          />
          <Etikett x={X0 + i * BREITE + BREITE / 2} y={276} anker="middle" farbe={i === 0 ? F.linie : F.kupferHell}>
            {s.name}
          </Etikett>
        </Folge>
      ))}
      {GRENZEN.map((g, i) => (
        <g key={g}>
          <path d={`M${X0 + (i + 1) * BREITE} 372 l0 18`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
          <Etikett x={X0 + (i + 1) * BREITE} y={426} anker="middle">
            {g}
          </Etikett>
        </g>
      ))}

      <Etikett x={360} y={540} anker="middle">
        Es zählt nicht nur die Zahl
      </Etikett>
      <Unterzeile x={360} y={574} anker="middle">
        sondern auch die Müdigkeit am Tag
      </Unterzeile>
      <Unterzeile x={360} y={604} anker="middle">
        und Herz und Kreislauf
      </Unterzeile>
    </Zeichnung>
  );
}
