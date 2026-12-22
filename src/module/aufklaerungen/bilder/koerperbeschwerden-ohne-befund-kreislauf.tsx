import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Der Kreislauf, der funktionelle Beschwerden am Laufen hält: Beschwerde, Sorge, Anspannung,
// Schonung, und wieder von vorn. In Bewegung läuft er einmal reihum, zuletzt erscheint die Mitte.

function Knoten({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={y} r="52" {...KONTUR} fill={F.petrolDunkel} />
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}

const ab = (i: number) => 0.6 + i * 0.75;

export default function KoerperbeschwerdenOhneBefundKreislauf() {
  return (
    <Zeichnung titel="Kreislauf aus vier Stationen: Eine Beschwerde führt zu Sorge und mehr Aufmerksamkeit, das erhöht die Anspannung, man schont sich und verliert Kraft, und die Beschwerde wird stärker. In der Mitte: Der Kreislauf lässt sich an jeder Stelle unterbrechen.">
      {/* Beschwerde: Blitz */}
      <Folge ab={ab(0)}>
        <Knoten x={360} y={160}>
          <path d="M8 -30 L-14 4 L2 4 L-8 30 L16 -6 L0 -6 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        </Knoten>
        <Etikett x={360} y={82} anker="middle" farbe={F.kupferHell}>
          Beschwerde
        </Etikett>
      </Folge>

      <Folge ab={ab(1)}>
        <Pfeil d="M420 172 C480 190 530 230 552 284" farbe={F.leise} />
      </Folge>

      {/* Sorge: Auge, das genau hinsieht */}
      <Folge ab={ab(2)}>
        <Knoten x={570} y={350}>
          <path d="M-30 0 Q0 -26 30 0 Q0 26 -30 0 Z" {...KONTUR} />
          <circle cx="0" cy="0" r="9" fill={F.linie} />
        </Knoten>
        <Etikett x={570} y={440} anker="middle">
          Sorge
        </Etikett>
        <Unterzeile x={570} y={472} anker="middle">
          mehr darauf achten
        </Unterzeile>
      </Folge>

      <Folge ab={ab(3)}>
        <Pfeil d="M540 500 C510 530 470 550 424 556" farbe={F.leise} />
      </Folge>

      {/* Anspannung: gezackte Linie */}
      <Folge ab={ab(4)}>
        <Knoten x={360} y={560}>
          <path d="M-30 6 L-18 -14 L-6 14 L6 -14 L18 14 L30 -6" {...KONTUR} />
        </Knoten>
        <Etikett x={360} y={650} anker="middle">
          Anspannung
        </Etikett>
      </Folge>

      <Folge ab={ab(5)}>
        <Pfeil d="M296 556 C250 550 210 530 180 500" farbe={F.leise} />
      </Folge>

      {/* Schonung: Liege */}
      <Folge ab={ab(6)}>
        <Knoten x={150} y={350}>
          <path d="M-30 12 L30 12 M-30 12 L-30 -10 M30 12 L30 20 M-30 12 L-30 20" {...KONTUR} />
          <rect x="-24" y="-4" width="20" height="12" rx="5" fill={F.linie} />
        </Knoten>
        <Etikett x={150} y={440} anker="middle">
          Schonung
        </Etikett>
        <Unterzeile x={150} y={472} anker="middle">
          weniger Kraft
        </Unterzeile>
      </Folge>

      <Folge ab={ab(7)}>
        <Pfeil d="M168 284 C190 230 240 190 300 172" farbe={F.kupfer} />
      </Folge>

      <Folge ab={ab(8) + 0.3} von={0} dauer={1.2}>
        <Etikett x={360} y={346} anker="middle" farbe={F.kupferHell}>
          Unterbrechen
        </Etikett>
        <Unterzeile x={360} y={380} anker="middle">
          geht an jeder Stelle
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
