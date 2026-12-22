import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

function Kachel({
  x,
  y,
  titel,
  unter,
  children,
}: {
  x: number;
  y: number;
  titel: string;
  unter: string;
  children: ReactNode;
}) {
  return (
    <g>
      <rect x={x - 150} y={y - 110} width="300" height="220" rx="24" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(${x} ${y - 40})`}>{children}</g>
      <Etikett x={x} y={y + 56} anker="middle">
        {titel}
      </Etikett>
      <Unterzeile x={x} y={y + 86} anker="middle">
        {unter}
      </Unterzeile>
    </g>
  );
}

/** Roter Schrägstrich für „weglassen“. */
function Durchgestrichen() {
  return <path d="M-52 34 L52 -34" stroke={F.kupfer} strokeWidth="9" strokeLinecap="round" />;
}

/** Vier einfache Maßnahmen gegen das Schnarchen, darunter die Zahnschiene als Möglichkeit. */
export default function SchnarchenHilfe() {
  return (
    <Zeichnung titel="Vier Maßnahmen gegen Schnarchen: auf der Seite schlafen, abnehmen bei Übergewicht, abends kein Alkohol, nicht rauchen. Darunter als weitere Möglichkeit eine Zahnschiene, die den Unterkiefer nachts vorn hält">
      <Folge ab={0.3}>
        <Kachel x={190} y={150} titel="Auf der Seite" unter="statt Rückenlage">
          {/* Bett, Kissen, Mensch auf der Seite */}
          <path d="M-100 34 L100 34" {...KONTUR} />
          <rect x="-98" y="14" width="52" height="18" rx="9" fill={F.petrolHell} />
          <circle cx="-66" cy="-6" r="19" fill={F.creme} />
          <path d="M-40 6 C0 -22 40 -14 88 12" fill="none" stroke={F.creme} strokeWidth="26" strokeLinecap="round" />
        </Kachel>
      </Folge>
      <Folge ab={1.1}>
        <Kachel x={530} y={150} titel="Abnehmen" unter="bei Übergewicht">
          {/* Waage mit Pfeil nach unten */}
          <rect x="-62" y="-30" width="100" height="66" rx="14" {...KONTUR} fill={F.petrol} />
          <path d="M-36 6 A24 24 0 0 1 12 6" {...KONTUR} />
          <path d="M-12 6 L-2 -10" {...KONTUR} />
          <Pfeil d="M70 -30 L70 28" farbe={F.kupferHell} />
        </Kachel>
      </Folge>
      <Folge ab={1.9}>
        <Kachel x={190} y={400} titel="Kein Alkohol" unter="am Abend">
          {/* Weinglas, durchgestrichen */}
          <path d="M-24 -40 L24 -40 C24 -6 14 4 0 6 C-14 4 -24 -6 -24 -40 Z" {...KONTUR} fill={F.petrol} />
          <path d="M0 6 L0 34 M-20 36 L20 36" {...KONTUR} />
          <Durchgestrichen />
        </Kachel>
      </Folge>
      <Folge ab={2.7}>
        <Kachel x={530} y={400} titel="Nicht rauchen" unter="auch abends nicht">
          {/* Zigarette, durchgestrichen */}
          <rect x="-56" y="-10" width="90" height="20" rx="4" fill={F.creme} />
          <rect x="34" y="-10" width="24" height="20" rx="4" fill={F.kupferHell} />
          <path d="M-66 -22 q-10 -10 0 -20" {...KONTUR} stroke={F.leise} />
          <Durchgestrichen />
        </Kachel>
      </Folge>

      <Folge ab={3.5}>
        <Etikett x={360} y={590} anker="middle" farbe={F.kupferHell}>
          Auf Wunsch: Zahnschiene
        </Etikett>
        <Unterzeile x={360} y={624} anker="middle">
          hält den Unterkiefer nachts etwas vorn
        </Unterzeile>
        <Unterzeile x={360} y={654} anker="middle">
          angepasst in der Zahnarztpraxis
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
