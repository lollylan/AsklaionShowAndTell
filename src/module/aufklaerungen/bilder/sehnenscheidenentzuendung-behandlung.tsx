import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Glied, Spritze } from './hand-herz-teile';

// Drei Stufen untereinander: Schiene, Kortisonspritze, kleiner Eingriff.

function Stufe({ y, nr, ab, etikett, unterzeile, selten = false, children }: { y: number; nr: string; ab: number; etikett: string; unterzeile: string; selten?: boolean; children: React.ReactNode }) {
  return (
    <Folge ab={ab}>
      <rect x="40" y={y - 90} width="640" height="180" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" strokeDasharray={selten ? '10 8' : undefined} />
      <circle cx="96" cy={y} r="30" fill={selten ? F.petrol : F.kupfer} stroke={F.linie} strokeWidth="3" />
      <text x="96" y={y + 10} textAnchor="middle" fontSize="28" fontWeight="700" fill={F.linie}>
        {nr}
      </text>
      <g transform={`translate(230 ${y})`}>{children}</g>
      <Etikett x={350} y={y - 6}>
        {etikett}
      </Etikett>
      <Unterzeile x={350} y={y + 28}>
        {unterzeile}
      </Unterzeile>
    </Folge>
  );
}

export default function SehnenscheidenentzuendungBehandlung() {
  return (
    <Zeichnung titel="Drei Stufen der Behandlung. Erstens: entlasten mit einer Schiene für Handgelenk und Daumen, einige Wochen. Zweitens: eine Kortisonspritze an das Sehnenfach, wenn das nicht reicht. Drittens, selten nötig: ein kleiner Eingriff, der das Sehnenfach öffnet">
      <Stufe y={140} nr="1" ab={0.4} etikett="Entlasten, Schiene" unterzeile="für einige Wochen">
        {/* Unterarm und Hand mit Schiene über Handgelenk und Daumen */}
        <Glied d="M-80 30 L30 0" breite={44} />
        <Glied d="M30 0 L78 -14" breite={36} />
        <Glied d="M22 -6 L46 -50" breite={18} />
        <path d="M-44 20 L22 2" stroke={F.creme} strokeWidth="50" strokeLinecap="butt" />
        <path d="M18 -4 L36 -36" stroke={F.creme} strokeWidth="24" strokeLinecap="butt" />
        <path d="M-30 -8 L-18 40 M-4 -14 L8 32" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
      </Stufe>
      <Stufe y={360} nr="2" ab={1.2} etikett="Kortisonspritze" unterzeile="wenn das nicht reicht">
        <g transform="scale(0.8)">
          <Spritze />
        </g>
      </Stufe>
      <Stufe y={580} nr="3" ab={2} selten etikett="Kleiner Eingriff" unterzeile="selten nötig">
        {/* Sehnen, darüber das geöffnete Sehnenfach */}
        <path d="M-84 -10 H84 M-84 12 H84" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
        <path d="M-30 -34 H-6 V36 H-30 Z" {...KONTUR} fill={F.kupfer} />
        <path d="M30 -34 H6 V36 H30 Z" {...KONTUR} fill={F.kupfer} />
      </Stufe>
    </Zeichnung>
  );
}
