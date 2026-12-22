import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

/** Eine Kachel mit Bild oben und zwei Zeilen Text unten. */
function Kachel({
  x,
  y,
  ab,
  titel,
  zeile,
  wichtig = false,
  children,
}: {
  x: number;
  y: number;
  ab: number;
  titel: string;
  zeile: string;
  wichtig?: boolean;
  children: ReactNode;
}) {
  return (
    <Folge ab={ab}>
      <rect x={x} y={y} width="320" height="322" rx="22" fill={F.petrolDunkel} stroke={wichtig ? F.kupfer : F.leise} strokeWidth={wichtig ? 4 : 2} />
      <g transform={`translate(${x} ${y})`}>{children}</g>
      <Etikett x={x + 160} y={y + 258} anker="middle" farbe={wichtig ? F.kupferHell : F.linie}>
        {titel}
      </Etikett>
      <Unterzeile x={x + 160} y={y + 292} anker="middle">
        {zeile}
      </Unterzeile>
    </Folge>
  );
}

/** Haken in einem Kreis: unbedenklich. */
function Haken({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="24" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d={`M${cx - 11} ${cy + 1} L${cx - 3} ${cy + 10} L${cx + 12} ${cy - 9}`} fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Alltag mit Herzschrittmacher: Ausweis, Handy, Induktionsherd, MRT. */
export default function HerzschrittmacherAlltag() {
  return (
    <Zeichnung titel="Vier Hinweise für den Alltag mit Herzschrittmacher: den Ausweis immer dabeihaben, Handy und Haushaltsgeräte sind erlaubt, am Induktionsherd etwas Abstand halten, ein MRT nur nach Rücksprache">
      {/* Ausweis */}
      <Kachel x={30} y={24} ab={0.4} titel="Ausweis" zeile="immer dabeihaben">
        <rect x="62" y="62" width="196" height="128" rx="14" {...KONTUR} fill={F.creme} />
        <path
          d="M118 104 C110 88 86 90 86 112 C86 132 108 146 118 158 C128 146 150 132 150 112 C150 90 126 88 118 104 Z"
          fill={F.kupfer}
          stroke={F.petrolDunkel}
          strokeWidth="3"
        />
        <path d="M172 100 L236 100 M172 126 L236 126 M172 152 L214 152" fill="none" stroke={F.petrol} strokeWidth="7" strokeLinecap="round" />
      </Kachel>

      {/* Handy */}
      <Kachel x={370} y={24} ab={1.2} titel="Handy erlaubt" zeile="Haushaltsgeräte auch">
        <rect x="92" y="36" width="96" height="176" rx="16" {...KONTUR} fill={F.petrol} />
        <rect x="104" y="58" width="72" height="116" rx="6" fill={F.tief} />
        <circle cx="140" cy="192" r="8" fill={F.linie} />
        <Haken cx={226} cy={70} />
      </Kachel>

      {/* Induktionsherd */}
      <Kachel x={30} y={372} ab={2.0} titel="Induktionsherd" zeile="etwas Abstand halten">
        <rect x="150" y="150" width="140" height="56" rx="8" {...KONTUR} fill={F.tief} />
        <ellipse cx="220" cy="150" rx="46" ry="9" fill="none" stroke={F.kupferHell} strokeWidth="4" />
        <path d="M178 144 L178 112 Q178 104 186 104 L254 104 Q262 104 262 112 L262 144" {...KONTUR} fill={F.petrolHell} />
        <path d="M262 118 L288 118" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        {/* Person */}
        <circle cx="64" cy="58" r="22" {...KONTUR} fill={F.petrol} />
        <path d="M64 88 L64 206" fill="none" stroke={F.linie} strokeWidth="44" strokeLinecap="round" />
        <path d="M64 88 L64 206" fill="none" stroke={F.petrol} strokeWidth="36" strokeLinecap="round" />
        <circle cx="74" cy="104" r="7" fill={F.kupferHell} />
        {/* Abstand */}
        <path d="M98 86 L166 86 M108 78 L98 86 L108 94 M156 78 L166 86 L156 94" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      {/* MRT */}
      <Kachel x={370} y={372} ab={2.8} titel="MRT" zeile="nur nach Rücksprache" wichtig>
        <rect x="64" y="40" width="150" height="150" rx="30" {...KONTUR} fill={F.petrolHell} />
        <circle cx="139" cy="115" r="46" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <path d="M112 150 L262 150 L262 166 L112 166" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M236 166 L236 206 M76 190 L76 206 M202 190 L202 206" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <path d="M40 206 L288 206" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
