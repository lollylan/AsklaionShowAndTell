import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vier Bausteine der Behandlung: Medikamente, Gespräche, Familie, Alltag. Darunter der Hinweis,
// Medikamente nicht plötzlich abzusetzen. In Bewegung erscheinen die Bausteine nacheinander.

function Baustein({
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
      <rect x={x} y={y} width="280" height="210" rx="18" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <g transform={`translate(${x + 140} ${y + 68})`}>{children}</g>
      <Etikett x={x + 140} y={y + 150} anker="middle">
        {titel}
      </Etikett>
      <Unterzeile x={x + 140} y={y + 182} anker="middle">
        {unter}
      </Unterzeile>
    </g>
  );
}

export default function PsychoseBehandlung() {
  return (
    <Zeichnung titel="Vier Bausteine der Behandlung, die zusammenwirken: Medikamente in möglichst niedriger Dosis, Gespräche und Psychotherapie, die Familie wird einbezogen, und Hilfe im Alltag bei Wohnen und Arbeit. Medikamente nicht plötzlich absetzen.">
      <Etikett x={360} y={66} anker="middle">
        Mehrere Bausteine wirken zusammen
      </Etikett>

      <Folge ab={0.5}>
        <Baustein x={70} y={100} titel="Medikamente" unter="so niedrig wie möglich">
          <g transform="rotate(-30)">
            <rect x="-40" y="-18" width="80" height="36" rx="18" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
            <line x1="0" y1="-18" x2="0" y2="18" stroke={F.linie} strokeWidth="4" />
          </g>
        </Baustein>
      </Folge>
      <Folge ab={1.3}>
        <Baustein x={370} y={100} titel="Gespräche" unter="Therapie und Schulung">
          <path d="M-46 -30 L10 -30 Q20 -30 20 -20 L20 2 Q20 12 10 12 L-22 12 L-36 26 L-34 12 L-46 12 Q-56 12 -56 2 L-56 -20 Q-56 -30 -46 -30 Z" {...KONTUR} fill={F.petrolHell} />
          <path d="M0 -6 L44 -6 Q54 -6 54 4 L54 22 Q54 32 44 32 L40 32 L42 44 L28 32 L0 32" {...KONTUR} />
        </Baustein>
      </Folge>
      <Folge ab={2.1}>
        <Baustein x={70} y={330} titel="Familie" unter="wird einbezogen">
          <circle cx="-34" cy="-16" r="13" fill={F.linie} />
          <path d="M-58 32 C-58 6 -10 6 -10 32" {...KONTUR} />
          <circle cx="34" cy="-16" r="13" fill={F.linie} />
          <path d="M10 32 C10 6 58 6 58 32" {...KONTUR} />
          <circle cx="0" cy="4" r="9" fill={F.kupferHell} />
        </Baustein>
      </Folge>
      <Folge ab={2.9}>
        <Baustein x={370} y={330} titel="Alltag" unter="Wohnen und Arbeit">
          <path d="M-42 4 L0 -34 L42 4" {...KONTUR} />
          <path d="M-30 -4 L-30 34 L30 34 L30 -4" {...KONTUR} />
          <rect x="-9" y="8" width="18" height="26" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </Baustein>
      </Folge>

      <Folge ab={3.9} von={0} dauer={1.2}>
        <Etikett x={360} y={612} anker="middle" farbe={F.kupferHell}>
          Nicht plötzlich absetzen
        </Etikett>
        <Unterzeile x={360} y={646} anker="middle">
          Nebenwirkungen ansprechen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
