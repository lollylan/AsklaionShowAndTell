import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Was hilft: oben Bewegung, die in kleinen Schritten gesteigert wird (Balken wachsen von links
// nach rechts), unten die drei Begleiter feste Termine, Entspannung und Gespräche.

const BODEN = 360;
const BALKEN: [number, number][] = [
  [120, 50],
  [250, 100],
  [380, 150],
  [510, 200],
];

function Begleiter({ x, children }: { x: number; children: ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={500} r="50" {...KONTUR} fill={F.petrolDunkel} />
      <g transform={`translate(${x} 500)`}>{children}</g>
    </g>
  );
}

export default function KoerperbeschwerdenOhneBefundSchritte() {
  return (
    <Zeichnung
      spiegelbar
      titel="Oben vier Balken, die von links nach rechts höher werden: Bewegung klein anfangen und langsam steigern. Unten drei Begleiter: feste Termine, Entspannung und Gespräche."
    >
      <Etikett x={360} y={76} anker="middle">
        Bewegung: klein anfangen
      </Etikett>
      <Unterzeile x={360} y={110} anker="middle">
        langsam steigern, Woche für Woche
      </Unterzeile>

      <line x1="80" y1={BODEN + 2} x2="640" y2={BODEN + 2} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {BALKEN.map(([x, hoehe], i) => (
        <Folge key={x} ab={0.6 + i * 0.7}>
          <rect
            x={x}
            y={BODEN - hoehe}
            width="90"
            height={hoehe}
            rx="8"
            fill={i === BALKEN.length - 1 ? F.petrolHell : F.petrol}
            stroke={F.linie}
            strokeWidth="4"
          />
        </Folge>
      ))}
      <Wachsen d="M150 288 L260 238 L390 188 L530 136" farbe={F.kupfer} breite={6} dauer={2.6} ab={0.8} />
      <path d="M530 136 L508 132 M530 136 L518 156" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" fill="none" />

      {/* Feste Termine: Kalenderblatt */}
      <Folge ab={3.6}>
        <Begleiter x={130}>
          <rect x="-24" y="-20" width="48" height="44" rx="5" {...KONTUR} />
          <path d="M-24 -6 L24 -6 M-12 -28 L-12 -14 M12 -28 L12 -14" {...KONTUR} />
          <circle cx="0" cy="10" r="5" fill={F.kupferHell} />
        </Begleiter>
        <Etikett x={130} y={596} anker="middle">
          Feste Termine
        </Etikett>
      </Folge>

      {/* Entspannung: ruhige Welle */}
      <Folge ab={4.3}>
        <Begleiter x={360}>
          <path d="M-30 0 C-20 -18 -10 -18 0 0 C10 18 20 18 30 0" {...KONTUR} />
        </Begleiter>
        <Etikett x={360} y={596} anker="middle">
          Entspannung
        </Etikett>
        <Unterzeile x={360} y={628} anker="middle">
          und genug Schlaf
        </Unterzeile>
      </Folge>

      {/* Gespräche: Sprechblase */}
      <Folge ab={5.0}>
        <Begleiter x={590}>
          <path d="M-26 -20 L26 -20 Q30 -20 30 -16 L30 8 Q30 12 26 12 L-4 12 L-16 26 L-14 12 L-26 12 Q-30 12 -30 8 L-30 -16 Q-30 -20 -26 -20 Z" {...KONTUR} />
        </Begleiter>
        <Etikett x={590} y={596} anker="middle">
          Gespräche
        </Etikett>
        <Unterzeile x={590} y={628} anker="middle">
          Psychotherapie
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
