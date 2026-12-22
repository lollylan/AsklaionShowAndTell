import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Urinkultur: Urin auf dem Nährboden, nach ein bis zwei Tagen sind Bakterien zu Häufchen
// herangewachsen. Unten der Antibiotika-Test: ein freier Hof um das Plättchen heißt, es wirkt.

const KOLONIEN: [number, number, number][] = [
  [-46, -40, 10],
  [-8, -62, 8],
  [34, -44, 11],
  [60, 0, 8],
  [-64, 10, 9],
  [-18, -8, 12],
  [22, 26, 9],
  [-36, 52, 8],
  [50, 50, 7],
  [4, 66, 7],
];

function Schale({ x, y, children }: { x: number; y: number; children?: ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={y} r="112" {...KONTUR} fill={F.petrolDunkel} />
      <circle cx={x} cy={y} r="96" fill={F.petrol} stroke={F.leise} strokeWidth="2" />
      {children}
    </g>
  );
}

export default function UrintestKultur() {
  return (
    <Zeichnung titel="Urinkultur: Der Urin wird auf einen Nährboden gestrichen. Nach ein bis zwei Tagen sind Bakterien zu sichtbaren Häufchen herangewachsen. Im Antibiotika-Test zeigt ein freier Hof um ein Plättchen, dass dieses Antibiotikum wirkt.">
      <Schale x={170} y={190}>
        <path d="M110 150 q30 -24 60 0 t60 0 M110 190 q30 -24 60 0 t60 0 M110 230 q30 -24 60 0 t60 0" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" />
      </Schale>
      <Pfeil d="M300 190 L416 190" farbe={F.leise} />
      <Schale x={550} y={190}>
        {KOLONIEN.map(([dx, dy, r], i) => (
          <Folge key={i} ab={1 + i * 0.25} von={0} dauer={0.9}>
            <circle cx={550 + dx} cy={190 + dy} r={r} fill={F.kupferHell} />
          </Folge>
        ))}
      </Schale>
      <Etikett x={170} y={346} anker="middle">
        Urin auf Nährboden
      </Etikett>
      <Etikett x={550} y={346} anker="middle">
        Bakterien wachsen
      </Etikett>
      <Unterzeile x={550} y={376} anker="middle">
        nach 1 bis 2 Tagen
      </Unterzeile>

      {/* Antibiotika-Test */}
      <Folge ab={4}>
        <Schale x={170} y={540}>
          <circle cx="170" cy="540" r="96" fill={F.kupferHell} opacity="0.55" />
          <circle cx="130" cy="505" r="44" fill={F.petrol} />
          <circle cx="130" cy="505" r="13" fill={F.creme} stroke={F.tief} strokeWidth="2" />
          <circle cx="216" cy="580" r="13" fill={F.creme} stroke={F.tief} strokeWidth="2" />
        </Schale>
        <path d="M312 505 L176 505" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
        <circle cx="176" cy="505" r="5" fill={F.leise} />
        <Etikett x={324} y={500}>
          freier Hof
        </Etikett>
        <Unterzeile x={324} y={530}>
          dieses Antibiotikum wirkt
        </Unterzeile>
        <path d="M312 596 L234 584" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
        <circle cx="234" cy="584" r="5" fill={F.leise} />
        <Etikett x={324} y={600}>
          kein Hof
        </Etikett>
        <Unterzeile x={324} y={630}>
          wirkt nicht
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
