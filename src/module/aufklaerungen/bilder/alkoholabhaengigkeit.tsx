import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Die sechs Zeichen einer Alkoholabhängigkeit als Kacheln (nach ICD-10). In Bewegung erscheinen
// sie nacheinander, zuletzt der Hinweis: mehrere davon ansprechen.

const SPALTEN = [40, 370];
const ZEILEN = [120, 290, 460];

function Kachel({
  spalte,
  zeile,
  titel,
  zusatz,
  children,
}: {
  spalte: number;
  zeile: number;
  titel: string;
  zusatz: string;
  children: ReactNode;
}) {
  const x = SPALTEN[spalte];
  const y = ZEILEN[zeile];
  return (
    <g>
      <rect x={x} y={y} width="310" height="150" rx="18" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform={`translate(${x + 155} ${y + 46})`}>{children}</g>
      <Etikett x={x + 155} y={y + 104} anker="middle">
        {titel}
      </Etikett>
      <Unterzeile x={x + 155} y={y + 134} anker="middle">
        {zusatz}
      </Unterzeile>
    </g>
  );
}

/** Kleines Glas, Mitte bei (0, 0). */
function Glas({ x = 0, voll = F.kupfer }: { x?: number; voll?: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-11 -6 L11 -6 L8 20 L-8 20 Z" fill={voll} />
      <path d="M-13 -22 L13 -22 L9 22 L-9 22 Z" {...KONTUR} strokeWidth={3} />
    </g>
  );
}

const ab = (i: number) => 0.5 + i * 0.7;

export default function Alkoholabhaengigkeit() {
  return (
    <Zeichnung titel="Sechs Zeichen einer Alkoholabhängigkeit: starkes Verlangen, die Menge lässt sich nicht steuern, Entzugszeichen wie Zittern und Schwitzen, Gewöhnung, anderes wird vernachlässigt, Weitertrinken trotz Schäden. Wer mehrere davon bemerkt, sollte darüber sprechen.">
      <Etikett x={360} y={80} anker="middle">
        Zeichen einer Abhängigkeit
      </Etikett>

      <Folge ab={ab(0)}>
        <Kachel spalte={0} zeile={0} titel="Starker Drang" zusatz="kaum zu bremsen">
          <path d="M-52 0 L-24 0" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" markerEnd="url(#pfeilspitze)" fill="none" />
          <Glas x={6} />
        </Kachel>
      </Folge>
      <Folge ab={ab(1)}>
        <Kachel spalte={1} zeile={0} titel="Kontrollverlust" zusatz="Menge nicht steuerbar">
          <Glas x={-34} />
          <Glas x={0} />
          <Glas x={34} />
        </Kachel>
      </Folge>
      <Folge ab={ab(2)}>
        <Kachel spalte={0} zeile={1} titel="Entzug" zusatz="Zittern, Schwitzen, Unruhe">
          <path d="M-44 4 L-33 -14 L-22 14 L-11 -14 L0 14 L11 -14 L22 14 L33 -14 L44 4" {...KONTUR} stroke={F.kupferHell} />
        </Kachel>
      </Folge>
      <Folge ab={ab(3)}>
        <Kachel spalte={1} zeile={1} titel="Gewöhnung" zusatz="mehr vertragen als früher">
          <g transform="translate(-30 6) scale(0.6)">
            <Glas voll={F.petrolHell} />
          </g>
          <path d="M-12 4 L10 4" stroke={F.leise} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" fill="none" />
          <g transform="translate(34 0) scale(1.1)">
            <Glas />
          </g>
        </Kachel>
      </Folge>
      <Folge ab={ab(4)}>
        <Kachel spalte={0} zeile={2} titel="Rückzug" zusatz="anderes kommt zu kurz">
          <path d="M-26 22 L-26 -4 L0 -24 L26 -4 L26 22 Z" fill="none" stroke={F.leise} strokeWidth="4" strokeDasharray="7 7" strokeLinejoin="round" strokeLinecap="round" />
        </Kachel>
      </Folge>
      <Folge ab={ab(5)}>
        <Kachel spalte={1} zeile={2} titel="Weitertrinken" zusatz="trotz Schäden">
          <path d="M0 -24 L28 22 L-28 22 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
          <path d="M0 -6 L0 8" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="15" r="3" fill={F.linie} />
        </Kachel>
      </Folge>

      <Folge ab={ab(6) + 0.3} von={0} dauer={1.2}>
        <Etikett x={360} y={672} anker="middle" farbe={F.kupferHell}>
          Mehrere davon? Bitte ansprechen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
