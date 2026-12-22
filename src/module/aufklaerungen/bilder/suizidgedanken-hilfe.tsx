import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Drei Wege zu sofortiger Hilfe als Karten: Notruf 112, Telefonseelsorge (0800 111 0 111,
// 0800 111 0 222, 116 123), Praxis oder Klinik. Die Karten erscheinen nacheinander.

function Karte({
  y,
  hoehe,
  wichtig = false,
  children,
}: {
  y: number;
  hoehe: number;
  wichtig?: boolean;
  children: ReactNode;
}) {
  return (
    <g>
      <rect
        x="50"
        y={y}
        width="620"
        height={hoehe}
        rx="20"
        fill={F.petrolDunkel}
        stroke={wichtig ? F.kupfer : F.leise}
        strokeWidth={wichtig ? 4 : 2}
      />
      {children}
    </g>
  );
}

/** Telefonhörer im Kreis, Mitte bei (x, y). */
function Hoerer({ x, y, farbe = F.petrol }: { x: number; y: number; farbe?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="42" fill={farbe} stroke={F.linie} strokeWidth="4" />
      <path
        d="M-20 -16 Q-22 -24 -14 -24 L-6 -24 L-2 -12 L-9 -7 Q-3 5 9 11 L14 4 L26 8 L26 16 Q26 24 18 22 Q-14 14 -20 -16 Z"
        transform={`translate(${x - 2} ${y + 1})`}
        fill={F.linie}
      />
    </g>
  );
}

export default function SuizidgedankenHilfe() {
  return (
    <Zeichnung titel="Drei Wege zu sofortiger Hilfe: der Notruf 112 bei akuter Gefahr; die Telefonseelsorge unter 0800 111 0 111, 0800 111 0 222 oder 116 123, Tag und Nacht, kostenfrei und anonym; die Praxis oder eine psychiatrische Klinik, die jederzeit ohne Überweisung aufnimmt.">
      <Folge ab={0.5}>
        <Karte y={50} hoehe={130} wichtig>
          <Hoerer x={120} y={115} farbe={F.kupfer} />
          <Etikett x={190} y={108} farbe={F.kupferHell}>
            Notruf 112
          </Etikett>
          <Unterzeile x={190} y={142}>
            bei akuter Gefahr, nicht allein bleiben
          </Unterzeile>
        </Karte>
      </Folge>

      <Folge ab={1.5}>
        <Karte y={204} hoehe={206}>
          <Hoerer x={120} y={307} />
          <Etikett x={190} y={252}>
            Telefonseelsorge
          </Etikett>
          <Etikett x={190} y={292} farbe={F.kupferHell}>
            0800 111 0 111
          </Etikett>
          <Unterzeile x={190} y={328}>
            oder 0800 111 0 222, 116 123
          </Unterzeile>
          <Unterzeile x={190} y={376}>
            Tag und Nacht, kostenfrei, anonym
          </Unterzeile>
        </Karte>
      </Folge>

      <Folge ab={2.5}>
        <Karte y={434} hoehe={160}>
          <circle cx="120" cy="514" r="42" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
          <path d="M98 534 L98 508 L120 490 L142 508 L142 534 Z" {...KONTUR} />
          <path d="M120 508 L120 526 M111 517 L129 517" {...KONTUR} />
          <Etikett x={190} y={488}>
            Praxis oder Klinik
          </Etikett>
          <Unterzeile x={190} y={522}>
            Praxis: kurzfristiger Termin
          </Unterzeile>
          <Unterzeile x={190} y={554}>
            Klinik: jederzeit, ohne Überweisung
          </Unterzeile>
        </Karte>
      </Folge>

      <Folge ab={3.6} von={0} dauer={1.2}>
        <Etikett x={360} y={662} anker="middle" farbe={F.kupferHell}>
          Sie sind nicht allein
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
