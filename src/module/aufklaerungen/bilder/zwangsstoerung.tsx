import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Kreislauf des Zwangs: Zwangsgedanke, Anspannung, Zwangshandlung, kurze Erleichterung und
// wieder von vorn. In Bewegung erscheinen die Stationen reihum, zuletzt die Stelle, an der die
// Behandlung ansetzt: die Zwangshandlung weglassen.

function Knoten({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={y} r="54" {...KONTUR} fill={F.petrolDunkel} />
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );
}

const ab = (i: number) => 0.6 + i * 0.7;

export default function Zwangsstoerung() {
  return (
    <Zeichnung titel="Kreislauf mit vier Stationen: Ein Zwangsgedanke löst Angst und Anspannung aus, die Zwangshandlung bringt kurz Erleichterung, dann kommt der Gedanke wieder. Die Behandlung setzt vor der Zwangshandlung an: Sie wird weggelassen.">
      {/* Zwangsgedanke: Gedankenblase */}
      <Folge ab={ab(0)}>
        <Knoten x={360} y={170}>
          <ellipse cx="2" cy="-8" rx="26" ry="18" {...KONTUR} strokeWidth="3" />
          <circle cx="-18" cy="18" r="5" fill={F.linie} />
          <circle cx="-28" cy="28" r="3" fill={F.linie} />
          <path d="M-8 -8 L12 -8" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        </Knoten>
        <Etikett x={360} y={88} anker="middle">
          Zwangsgedanke
        </Etikett>
      </Folge>

      <Folge ab={ab(1)}>
        <Pfeil d="M418 184 C480 204 536 250 558 296" farbe={F.leise} />
      </Folge>
      {/* Angst: gezackte Linie */}
      <Folge ab={ab(2)}>
        <Knoten x={570} y={360}>
          <path d="M-28 6 L-16 -16 L-4 14 L8 -20 L18 10 L28 -6" {...KONTUR} stroke={F.kupferHell} />
        </Knoten>
        <Etikett x={570} y={448} anker="middle">
          Angst, Anspannung
        </Etikett>
      </Folge>

      <Folge ab={ab(3)}>
        <Pfeil d="M548 486 C520 520 470 545 424 552" farbe={F.leise} />
      </Folge>
      {/* Zwangshandlung: immer wieder (Kreispfeil) */}
      <Folge ab={ab(4)}>
        <Knoten x={360} y={560}>
          <path d="M20 -12 A24 24 0 1 0 22 10" {...KONTUR} />
          <path d="M8 -16 L22 -12 L24 -27" {...KONTUR} />
        </Knoten>
        <Etikett x={360} y={648} anker="middle">
          Zwangshandlung
        </Etikett>
        <Unterzeile x={360} y={678} anker="middle">
          waschen, kontrollieren, zählen
        </Unterzeile>
      </Folge>

      <Folge ab={ab(5)}>
        <Pfeil d="M296 552 C250 545 200 520 172 486" farbe={F.leise} />
      </Folge>
      {/* kurze Erleichterung */}
      <Folge ab={ab(6)}>
        <Knoten x={150} y={360}>
          <circle cx="-16" cy="-10" r="5" fill={F.linie} />
          <circle cx="16" cy="-10" r="5" fill={F.linie} />
          <path d="M-20 12 C-10 24 10 24 20 12" {...KONTUR} />
        </Knoten>
        <Etikett x={150} y={448} anker="middle">
          kurz erleichtert
        </Etikett>
      </Folge>

      <Folge ab={ab(7)}>
        <Pfeil d="M162 296 C184 250 240 204 302 184" farbe={F.leise} />
      </Folge>

      {/* Ansatz der Behandlung: Schranke auf dem Weg zur Zwangshandlung */}
      <Folge ab={ab(8) + 0.3} von={0} dauer={1.2}>
        <path d="M478 506 L512 548" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
        <Etikett x={360} y={350} anker="middle" farbe={F.kupferHell}>
          Hier ansetzen
        </Etikett>
        <Unterzeile x={360} y={382} anker="middle">
          Handlung weglassen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
