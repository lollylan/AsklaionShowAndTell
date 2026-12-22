import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Die drei Stufen als Blick von oben auf ein Stück Haut: einzelne Knoten – Knoten mit einzelnen
// Gängen und Narben – ein ganzes Gebiet aus verbundenen Gängen. In Bewegung erscheinen die
// Stufen nacheinander.

const SPALTEN = [130, 360, 590];

function Haut({ x, children }: { x: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} 270)`}>
      <rect x="-94" y="-94" width="188" height="188" rx="26" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {children}
    </g>
  );
}

function Knoten({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />;
}

const GANG = { fill: 'none', stroke: F.kupferHell, strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const NARBE = { fill: 'none', stroke: F.creme, strokeWidth: 4, strokeLinecap: 'round' } as const;

export default function AcneInversaStufen() {
  return (
    <Zeichnung titel="Drei Hautstücke von oben: leicht mit einzelnen Knoten; mittel mit Knoten, einzelnen Gängen und Narben, dazwischen gesunde Haut; schwer mit einem ganzen Gebiet aus verbundenen Gängen, Knoten und Narben">
      <Etikett x={360} y={96} anker="middle">
        Drei Stufen
      </Etikett>

      <Folge ab={0.3}>
        <Haut x={SPALTEN[0]}>
          <Knoten x={-30} y={-18} />
          <Knoten x={34} y={30} r={11} />
        </Haut>
        <Etikett x={SPALTEN[0]} y={416} anker="middle">
          Leicht
        </Etikett>
        <Unterzeile x={SPALTEN[0]} y={448} anker="middle">
          einzelne Knoten
        </Unterzeile>
      </Folge>

      <Folge ab={1.6}>
        <Haut x={SPALTEN[1]}>
          <path d="M-50 -40 Q-20 -10 -14 26" {...GANG} />
          <Knoten x={-50} y={-40} />
          <Knoten x={-14} y={26} r={11} />
          <Knoten x={46} y={-34} r={11} />
          <path d="M26 36 L58 52 M34 54 L60 34" {...NARBE} />
        </Haut>
        <Etikett x={SPALTEN[1]} y={416} anker="middle">
          Mittel
        </Etikett>
        <Unterzeile x={SPALTEN[1]} y={448} anker="middle">
          erste Gänge, Narben
        </Unterzeile>
      </Folge>

      <Folge ab={2.9}>
        <Haut x={SPALTEN[2]}>
          <path d="M-58 -50 L-10 -30 L44 -56 M-10 -30 L-34 14 L-62 48 M-34 14 L20 22 L58 -6 M20 22 L36 60 L-10 64" {...GANG} />
          <Knoten x={-58} y={-50} r={11} />
          <Knoten x={-10} y={-30} />
          <Knoten x={44} y={-56} r={10} />
          <Knoten x={-34} y={14} r={12} />
          <Knoten x={20} y={22} />
          <Knoten x={58} y={-6} r={10} />
          <Knoten x={36} y={60} r={11} />
          <Knoten x={-62} y={48} r={10} />
          <path d="M-70 -8 L-52 -22 M56 26 L72 44 M-22 44 L-4 50" {...NARBE} />
        </Haut>
        <Etikett x={SPALTEN[2]} y={416} anker="middle" farbe={F.kupferHell}>
          Schwer
        </Etikett>
        <Unterzeile x={SPALTEN[2]} y={448} anker="middle">
          alles verbunden
        </Unterzeile>
      </Folge>

      {/* Legende */}
      <path d="M60 510 L660 510" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Knoten x={76} y={562} r={11} />
      <Unterzeile x={100} y={570}>
        Knoten, Abszess
      </Unterzeile>
      <path d="M312 562 L352 562" {...GANG} />
      <Unterzeile x={366} y={570}>
        Gang
      </Unterzeile>
      <path d="M500 552 L524 572 M500 572 L524 552" {...NARBE} />
      <Unterzeile x={538} y={570}>
        Narbe
      </Unterzeile>

      <Unterzeile x={360} y={654} anker="middle">
        Früh behandelt lässt sich das Fortschreiten oft bremsen
      </Unterzeile>
    </Zeichnung>
  );
}
