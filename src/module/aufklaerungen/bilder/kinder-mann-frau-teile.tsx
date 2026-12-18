import { F, KONTUR } from './bausteine';

// Gemeinsame Zeichen für Kinderkrankheiten, Nebenhoden- und Prostataentzündung sowie
// Regelschmerzen und Endometriose (daten/kinder-mann-frau.ts). Kein default-Export: Diese Datei
// ist keine eigene Zeichnung. Alle Zeichen sitzen um (0, 0) und passen in eine Kachel (etwa ±80).

/** Kapsel, schräg gestellt. */
export function Kapsel({ farbe = F.kupfer }: { farbe?: string }) {
  return (
    <g transform="rotate(-35)">
      <path d="M0 -24 L-44 -24 A24 24 0 0 0 -44 24 L0 24 Z" fill={farbe} stroke={F.linie} strokeWidth="4" />
      <path d="M0 -24 L44 -24 A24 24 0 0 1 44 24 L0 24 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Wärmflasche mit aufsteigender Wärme. */
export function Waermflasche() {
  return (
    <g>
      <rect x="-56" y="-30" width="112" height="96" rx="26" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <rect x="-16" y="-50" width="32" height="24" rx="4" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d="M-36 0 L36 0 M-36 20 L36 20 M-36 40 L36 40" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      <path d="M-78 50 Q-90 32 -78 14 Q-66 -4 -78 -22 M78 50 Q66 32 78 14 Q90 -4 78 -22" {...KONTUR} stroke={F.kupferHell} />
    </g>
  );
}

/** Blisterpackung mit zwei Reihen Tabletten. */
export function Blister({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g>
      <rect x="-74" y="-46" width="148" height="100" rx="12" fill={F.leise} stroke={F.linie} strokeWidth="4" />
      {[-48, -16, 16, 48].map((x) => [-18, 26].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill={farbe} stroke={F.linie} strokeWidth="3" />))}
    </g>
  );
}

/** Uhr; der Zeiger zeichnet sich bis auf drei Uhr. */
export function Uhr({ r = 56, farbe = F.kupferHell }: { r?: number; farbe?: string }) {
  return (
    <g>
      <circle cx="0" cy="0" r={r} fill={F.petrolDunkel} stroke={farbe} strokeWidth="5" />
      {[0, 90, 180, 270].map((w) => (
        <line key={w} x1="0" y1={-r + 8} x2="0" y2={-r + 18} stroke={F.linie} strokeWidth="4" strokeLinecap="round" transform={`rotate(${w})`} />
      ))}
      <line x1="0" y1="0" x2="0" y2={-r * 0.62} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <line x1="0" y1="0" x2={r * 0.5} y2="0" stroke={farbe} strokeWidth="5" strokeLinecap="round" />
      <circle cx="0" cy="0" r="6" fill={F.linie} />
    </g>
  );
}

/** Gehende Figur (Bewegung). */
export function Gehen() {
  return (
    <g {...KONTUR} strokeWidth={7}>
      <circle cx="6" cy="-60" r="16" fill={F.creme} strokeWidth={4} />
      <path d="M2 -40 L-6 14" />
      <path d="M-4 -26 L-30 -2 M-2 -26 L28 -10" />
      <path d="M-6 14 L-30 66 M-6 14 L22 64" />
    </g>
  );
}

/** Kühlakku mit Schneeflocke. */
export function Kuehlakku() {
  return (
    <g>
      <rect x="-64" y="-40" width="128" height="80" rx="18" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <g stroke={F.linie} strokeWidth="4" strokeLinecap="round">
        {[0, 60, 120].map((w) => (
          <line key={w} x1="0" y1="-26" x2="0" y2="26" transform={`rotate(${w})`} />
        ))}
      </g>
    </g>
  );
}

/** Zwei Köpfe mit Schultern nebeneinander (Partnerin oder Partner). */
export function Paar() {
  return (
    <g>
      {[-38, 38].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-36 70 Q-36 30 0 30 Q36 30 36 70 Z" {...KONTUR} fill={F.petrol} />
          <circle cx="0" cy="-4" r="28" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        </g>
      ))}
    </g>
  );
}

/** Spritze, waagerecht, Nadel rechts. */
export function Spritze() {
  return (
    <g>
      <rect x="-60" y="-16" width="86" height="32" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="-40" y="-16" width="44" height="32" fill={F.petrolHell} />
      <rect x="-60" y="-16" width="86" height="32" rx="6" fill="none" stroke={F.linie} strokeWidth="4" />
      <path d="M-60 0 L-80 0 M-80 -16 L-80 16 M26 0 L64 0" {...KONTUR} />
    </g>
  );
}

/** Häkchen in Petrol (erlaubt). */
export function Haken({ r = 30 }: { r?: number }) {
  return (
    <g>
      <circle cx="0" cy="0" r={r} fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} {...KONTUR} strokeWidth={5} />
    </g>
  );
}

/** Kreuz in Kupfer (verboten). */
export function Kreuz({ r = 30 }: { r?: number }) {
  const d = r * 0.4;
  return (
    <g>
      <circle cx="0" cy="0" r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <path d={`M${-d} ${-d} L${d} ${d} M${d} ${-d} L${-d} ${d}`} {...KONTUR} strokeWidth={5} />
    </g>
  );
}

/** Gebärmutter von vorn mit Eileitern und Eierstöcken, Mitte oben bei x = 360. */
export function Gebaermutter({ schleimhaut = F.kupferHell }: { schleimhaut?: string }) {
  return (
    <g>
      <path d="M266 206 C210 184 160 196 136 236 M454 206 C510 184 560 196 584 236" {...KONTUR} strokeWidth={10} />
      <path d="M266 206 C210 184 160 196 136 236 M454 206 C510 184 560 196 584 236" {...KONTUR} stroke={F.petrolHell} strokeWidth={4} />
      <ellipse cx="150" cy="276" rx="40" ry="28" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="570" cy="276" rx="40" ry="28" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path
        d="M258 214 C258 168 462 168 462 214 C462 310 410 380 386 420 L386 476 L334 476 L334 420 C310 380 258 310 258 214 Z"
        fill={F.petrol}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M298 216 Q360 204 422 216 Q392 300 360 392 Q328 300 298 216 Z" fill={schleimhaut} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

/** Herz (Kinderwunsch). */
export function Herz({ farbe = F.kupfer }: { farbe?: string }) {
  return (
    <path
      d="M0 56 C-60 14 -70 -20 -54 -42 C-38 -62 -10 -58 0 -34 C10 -58 38 -62 54 -42 C70 -20 60 14 0 56 Z"
      fill={farbe}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Bauchspiegelung: Bauchdecke mit Optik und feinem Instrument. */
export function Laparoskop() {
  return (
    <g>
      <path d="M-76 30 Q0 -6 76 30" {...KONTUR} />
      <path d="M-76 30 Q0 -6 76 30 L76 60 L-76 60 Z" fill={F.petrol} stroke="none" />
      <path d="M-76 30 Q0 -6 76 30" {...KONTUR} />
      <rect x="-34" y="-70" width="14" height="110" rx="6" transform="rotate(-18 -27 -15)" fill={F.leise} stroke={F.linie} strokeWidth="3" />
      <rect x="22" y="-60" width="10" height="96" rx="5" transform="rotate(20 27 -12)" fill={F.leise} stroke={F.linie} strokeWidth="3" />
      <circle cx="-8" cy="40" r="7" fill={F.kupfer} />
    </g>
  );
}

/** Kalender mit einem durchgestrichenen Tag (Fehltag). */
export function Kalender() {
  return (
    <g>
      <rect x="-56" y="-44" width="112" height="96" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="-56" y="-44" width="112" height="26" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <g fill={F.leise}>{[-34, -10, 14, 38].map((x) => [0, 26].map((y) => <rect key={`${x}-${y}`} x={x - 8} y={y - 4} width="16" height="14" rx="3" />))}</g>
      <path d="M2 -4 L26 24 M26 -4 L2 24" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/** Heft mit Zeilen (Schmerztagebuch). */
export function Tagebuch() {
  return (
    <g>
      <rect x="-46" y="-56" width="92" height="112" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M-30 -30 L30 -30 M-30 -8 L30 -8 M-30 14 L14 14 M-30 36 L22 36" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <circle cx="26" cy="14" r="7" fill={F.kupfer} />
    </g>
  );
}

/** Ultraschallkopf mit Schallwellen. */
export function Schallkopf() {
  return (
    <g>
      <rect x="-14" y="-64" width="28" height="70" rx="12" fill={F.leise} stroke={F.linie} strokeWidth="4" />
      <path d="M-24 6 L24 6 L18 22 L-18 22 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M-30 38 Q0 50 30 38 M-44 54 Q0 70 44 54" {...KONTUR} stroke={F.kupferHell} />
    </g>
  );
}

/** Klinikgebäude mit Kreuz (Zentrum). */
export function Zentrum() {
  return (
    <g>
      <rect x="-60" y="-34" width="120" height="88" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <rect x="-20" y="-64" width="40" height="40" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M0 -56 L0 -32 M-12 -44 L12 -44" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
      <g fill={F.leise}>
        {[-40, -12, 16].map((x) => (
          <rect key={x} x={x} y="-14" width="22" height="18" rx="3" />
        ))}
      </g>
      <rect x="-12" y="22" width="24" height="32" rx="3" fill={F.creme} />
    </g>
  );
}
