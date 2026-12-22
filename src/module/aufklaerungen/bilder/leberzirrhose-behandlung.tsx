import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Glas } from './after-leber-teile';
import { Verboten } from './kacheln-teile';

function Zeile({
  y,
  ab,
  name,
  text,
  wichtig = false,
  children,
}: {
  y: number;
  ab: number;
  name: string;
  text: string;
  wichtig?: boolean;
  children: ReactNode;
}) {
  return (
    <Folge ab={ab}>
      <circle cx="104" cy={y} r="62" fill={F.petrolDunkel} stroke={wichtig ? F.kupfer : F.leise} strokeWidth={wichtig ? 4 : 2} />
      <g transform={`translate(104 ${y})`}>{children}</g>
      <Etikett x={196} y={y - 6} farbe={wichtig ? F.kupferHell : F.linie}>
        {name}
      </Etikett>
      <Unterzeile x={196} y={y + 28}>
        {text}
      </Unterzeile>
    </Folge>
  );
}

/** Was zur Behandlung gehört: Ursache, Ultraschall, Magenspiegelung, Medikamente. */
export default function LeberzirrhoseBehandlung() {
  return (
    <Zeichnung titel="Vier Bausteine der Behandlung untereinander: kein Alkohol als wichtigste Maßnahme; Ultraschall der Leber alle sechs Monate, um Leberkrebs früh zu entdecken; eine Magenspiegelung, um Krampfadern zu finden und zu behandeln; Medikamente gegen Bauchwasser, hohen Druck und Verwirrtheit">
      <Zeile y={100} ab={0.4} name="Kein Alkohol" text="die Ursache behandeln" wichtig>
        <g transform="scale(0.9) translate(0 4)">
          <Glas />
        </g>
        <Verboten r={46} />
      </Zeile>

      <Zeile y={272} ab={1.4} name="Ultraschall alle 6 Monate" text="Leberkrebs früh entdecken">
        {/* Schallkopf mit Wellen */}
        <rect x="-11" y="-46" width="22" height="36" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d="M-24 -10 L24 -10 Q26 6 0 8 Q-26 6 -24 -10 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M-18 22 Q0 32 18 22 M-26 36 Q0 50 26 36" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Zeile>
      {/* halbes Jahr als halber Ring */}
      <Wachsen d="M104 210 A62 62 0 0 1 104 334" farbe={F.kupferHell} breite={6} dauer={1.6} ab={1.8} />

      <Zeile y={444} ab={2.4} name="Magenspiegelung" text="Krampfadern finden und behandeln">
        <path d="M-30 -40 C-30 6 26 -24 26 14 C26 38 -4 38 -6 18" fill="none" stroke={F.linie} strokeWidth="7" strokeLinecap="round" />
        <circle cx="-6" cy="14" r="8" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      </Zeile>

      <Zeile y={616} ab={3.4} name="Medikamente" text="gegen Bauchwasser, Druck, Verwirrtheit">
        <g transform="rotate(-35)">
          <rect x="-36" y="-30" width="72" height="28" rx="14" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <path d="M0 -30 L22 -30 A14 14 0 0 1 22 -2 L0 -2 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </g>
        <circle cx="12" cy="24" r="17" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <line x1="1" y1="24" x2="23" y2="24" stroke={F.leise} strokeWidth="3" />
      </Zeile>
    </Zeichnung>
  );
}
