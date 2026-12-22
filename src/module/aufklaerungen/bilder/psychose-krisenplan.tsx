import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Krisenplan als Karte mit drei Zeilen: meine Frühwarnzeichen, was mir hilft, wen ich anrufe.
// Darunter der Notruf. In Bewegung erscheinen die Zeilen nacheinander.

function Zeile({ y, titel, unter, children }: { y: number; titel: string; unter: string; children: ReactNode }) {
  return (
    <g>
      <circle cx="160" cy={y} r="40" {...KONTUR} fill={F.petrol} />
      <g transform={`translate(160 ${y})`}>{children}</g>
      <Etikett x={226} y={y - 4}>
        {titel}
      </Etikett>
      <Unterzeile x={226} y={y + 28}>
        {unter}
      </Unterzeile>
    </g>
  );
}

export default function PsychoseKrisenplan() {
  return (
    <Zeichnung titel="Ein Krisenplan als Karte mit drei Punkten: meine Frühwarnzeichen wie schlechter Schlaf, Unruhe und Misstrauen; was mir hilft, etwa Ruhe und vertraute Menschen; und wen ich anrufe. Im Notfall gilt der Notruf 112.">
      <Etikett x={360} y={70} anker="middle">
        Mein Krisenplan
      </Etikett>
      <rect x="80" y="104" width="560" height="440" rx="22" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />

      <Folge ab={0.5}>
        <Zeile y={186} titel="Meine Frühwarnzeichen" unter="Schlaf, Unruhe, Misstrauen">
          <path d="M0 -22 L22 16 L-22 16 Z" {...KONTUR} stroke={F.kupferHell} />
          <line x1="0" y1="-8" x2="0" y2="4" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="11" r="2.5" fill={F.kupferHell} />
        </Zeile>
      </Folge>
      <Folge ab={1.4}>
        <Zeile y={324} titel="Das hilft mir" unter="Ruhe, Schlaf, vertraute Menschen">
          <path d="M0 20 C-30 0 -24 -22 -10 -22 C-4 -22 0 -16 0 -12 C0 -16 4 -22 10 -22 C24 -22 30 0 0 20 Z" {...KONTUR} fill={F.petrolHell} />
        </Zeile>
      </Folge>
      <Folge ab={2.3}>
        <Zeile y={462} titel="Hier rufe ich an" unter="Arztpraxis, Angehörige">
          <path d="M-16 -22 L-4 -22 L0 -8 L-8 -2 C-4 8 2 14 10 18 L16 10 L24 16 L22 24 C0 28 -26 4 -16 -22 Z" {...KONTUR} fill={F.petrolHell} />
        </Zeile>
      </Folge>

      <Folge ab={3.4} von={0} dauer={1.2}>
        <Etikett x={360} y={612} anker="middle" farbe={F.kupferHell}>
          Im Notfall: 112
        </Etikett>
        <Unterzeile x={360} y={646} anker="middle">
          früh melden, nicht abwarten
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
