import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Der übliche Verlauf als Zeitstrahl: Mutterfleck, nach ein bis zwei Wochen viele Flecken, nach
// sechs bis acht Wochen abgeheilt. In Bewegung wächst der Zeitstrahl, die Stationen folgen.

const SPALTEN = [145, 360, 575];
const VIELE: [number, number, number][] = [
  [-50, -48, 20],
  [-8, -54, -15],
  [38, -44, 25],
  [-54, -6, -20],
  [-10, -8, 18],
  [36, 0, -22],
  [-44, 38, 22],
  [0, 40, -18],
  [46, 44, 20],
];

function Hautstueck({ x, children }: { x: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} 235)`}>
      <rect x="-88" y="-88" width="176" height="176" rx="26" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {children}
    </g>
  );
}

export default function RoeschenflechteVerlauf() {
  return (
    <Zeichnung titel="Zeitstrahl: Am Anfang steht ein einzelner Mutterfleck, nach ein bis zwei Wochen kommen viele kleine Flecken dazu, nach drei bis acht Wochen ist die Haut meist abgeheilt">
      <Etikett x={60} y={90}>
        Der übliche Verlauf
      </Etikett>

      <Folge ab={0.3}>
        <Hautstueck x={SPALTEN[0]}>
          <ellipse cx="0" cy="0" rx="40" ry="25" transform="rotate(-20)" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="5" strokeDasharray="7 5" />
        </Hautstueck>
      </Folge>
      <Folge ab={1.5}>
        <Hautstueck x={SPALTEN[1]}>
          {VIELE.map(([x, y, w]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="17" ry="9" transform={`rotate(${w} ${x} ${y})`} fill={F.kupfer} />
          ))}
        </Hautstueck>
      </Folge>
      <Folge ab={2.9}>
        <Hautstueck x={SPALTEN[2]}>
          <path className="zeichnung__aufrecht" d="M-34 2 L-10 28 L38 -30" fill="none" stroke={F.linie} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </Hautstueck>
      </Folge>

      {/* Zeitstrahl */}
      <Wachsen d="M60 400 L650 400" farbe={F.leise} breite={4} dauer={3.2} ab={0.2} />
      <path d="M648 388 L668 400 L648 412 Z" fill={F.leise} />
      {SPALTEN.map((x) => (
        <circle key={x} cx={x} cy="400" r="10" fill={F.linie} />
      ))}

      <Unterzeile x={SPALTEN[0]} y={446} anker="middle">
        Beginn
      </Unterzeile>
      <Etikett x={SPALTEN[0]} y={482} anker="middle">
        Mutterfleck
      </Etikett>
      <Unterzeile x={SPALTEN[1]} y={446} anker="middle">
        nach 1–2 Wochen
      </Unterzeile>
      <Etikett x={SPALTEN[1]} y={482} anker="middle">
        viele Flecken
      </Etikett>
      <Unterzeile x={SPALTEN[2]} y={446} anker="middle">
        nach 3–8 Wochen
      </Unterzeile>
      <Etikett x={SPALTEN[2]} y={482} anker="middle">
        abgeheilt
      </Etikett>

      <Etikett x={360} y={600} anker="middle" farbe={F.kupferHell}>
        Heilt von selbst
      </Etikett>
      <Unterzeile x={360} y={634} anker="middle">
        manchmal dauert es bis zu 3 Monate
      </Unterzeile>
    </Zeichnung>
  );
}
