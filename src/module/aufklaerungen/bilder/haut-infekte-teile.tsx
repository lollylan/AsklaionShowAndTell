import { F, KONTUR } from './bausteine';

// Gemeinsame Formen für Wundrose, Abszess, Zehennagel, Kopfläuse und Borkenflechte
// (daten/haut-infekte.ts). Kein default-Export: Diese Datei ist keine eigene Zeichnung.
// Alle Zeichen ohne eigene Lage sitzen um (0, 0) und passen in eine Kachel (etwa ±80).

/** Hautschnitt: Oberhaut, Lederhaut, Unterhaut mit Fettläppchen. Oben links bei (x, y). */
export function Hautschnitt({ x, y, b, h }: { x: number; y: number; b: number; h: number }) {
  const leder = Math.round(h * 0.62);
  const fett: [number, number][] = [];
  for (let i = 0; i * 44 + 42 <= b; i++) fett.push([x + 22 + i * 44, y + leder + (h - leder) / 2 + (i % 2 ? 6 : -6)]);
  return (
    <g>
      <rect x={x} y={y + leder} width={b} height={h - leder} fill={F.petrolDunkel} />
      {fett.map(([cx, cy]) => (
        <ellipse key={cx} cx={cx} cy={cy} rx="18" ry="14" fill="none" stroke={F.leise} strokeWidth="2" opacity="0.6" />
      ))}
      <rect x={x} y={y + 22} width={b} height={leder - 22} fill={F.petrol} />
      <rect x={x} y={y} width={b} height="22" fill={F.petrolHell} />
      <path d={`M${x} ${y} L${x + b} ${y}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Wassertropfen mit Spitze oben, Mitte des Bauchs bei (x, y). */
export function Tropfen({ x, y, r = 9, farbe = F.petrolHell }: { x: number; y: number; r?: number; farbe?: string }) {
  return (
    <path
      d={`M${x} ${y - r * 1.7} C${x} ${y - r * 1.7} ${x - r} ${y - r * 0.3} ${x - r} ${y} A${r} ${r} 0 0 0 ${x + r} ${y} C${x + r} ${y - r * 0.3} ${x} ${y - r * 1.7} ${x} ${y - r * 1.7} Z`}
      fill={farbe}
      stroke={F.linie}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  );
}

/** Kugelbakterien als kleine Kette, ab (x, y) nach rechts. */
export function Kette({ x, y, n = 3, farbe = F.kupfer }: { x: number; y: number; n?: number; farbe?: string }) {
  return (
    <g fill={farbe} stroke={F.linie} strokeWidth="1.5">
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={x + i * 13} cy={y + (i % 2) * 3} r="6.5" />
      ))}
    </g>
  );
}

/** Offene Hand, Finger nach oben. */
export function Hand() {
  return (
    <g fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round">
      {[
        [-40, -52],
        [-20, -64],
        [0, -62],
        [20, -50],
      ].map(([fx, fy]) => (
        <rect key={fx} x={fx} y={fy} width="18" height={20 - fy} rx="9" />
      ))}
      <rect x="-48" y="-30" width="18" height="52" rx="9" transform="rotate(-38 -39 22)" />
      <rect x="-42" y="-6" width="82" height="66" rx="24" />
    </g>
  );
}

/** Gefaltetes Handtuch (wie bei der Eichelentzündung). */
export function Handtuch({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g>
      <path d="M-80 -30 L60 -30 Q80 -30 80 -10 L80 50 L-80 50 Z" {...KONTUR} fill={farbe} />
      <path d="M-80 -30 Q-96 -30 -96 -10 L-96 30 Q-96 50 -80 50" {...KONTUR} fill={F.petrol} />
      <path d="M-80 14 L80 14 M-80 26 L80 26" stroke={F.linie} strokeWidth="3" opacity="0.7" />
    </g>
  );
}

/** Cremetube waagerecht mit Klecks rechts. */
export function Tube({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g>
      <path d="M-62 -26 L34 -26 Q42 -26 42 -18 L42 18 Q42 26 34 26 L-62 26 L-72 18 L-72 -18 Z" {...KONTUR} fill={farbe} />
      <rect x="42" y="-14" width="22" height="28" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      <path d="M68 4 Q76 -10 86 0 Q94 10 84 16 Q74 20 68 12 Z" fill={F.creme} stroke={F.linie} strokeWidth="2.5" />
    </g>
  );
}

/** Schüssel mit Wasser (Fußbad, Seifenlösung). */
export function Schuessel() {
  return (
    <g>
      <path d="M-78 -6 L78 -6 Q72 56 0 60 Q-72 56 -78 -6 Z" {...KONTUR} fill={F.petrol} />
      <path d="M-70 8 Q-52 0 -35 8 Q-18 16 0 8 Q18 0 35 8 Q52 16 70 8" fill="none" stroke={F.petrolHell} strokeWidth="5" strokeLinecap="round" />
      <path d="M-30 -24 Q-38 -40 -30 -56 M0 -22 Q-8 -40 0 -60 M30 -24 Q22 -40 30 -56" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Feinzahniger Kamm, waagerecht, Mitte bei (0, 0), etwa 150 breit. */
export function Kamm({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g>
      <rect x="-76" y="-30" width="152" height="24" rx="8" fill={farbe} stroke={F.linie} strokeWidth="3" />
      <g stroke={F.linie} strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 15 }, (_, i) => (
          <line key={i} x1={-66 + i * 9.4} y1="-6" x2={-66 + i * 9.4} y2="30" />
        ))}
      </g>
    </g>
  );
}

/** Kopflaus von oben, Kopf nach oben, Mitte bei (0, 0); `s` skaliert. */
export function Laus({ s = 1, farbe = F.kupfer }: { s?: number; farbe?: string }) {
  return (
    <g transform={`scale(${s})`}>
      <g stroke={F.linie} strokeWidth="3" strokeLinecap="round" fill="none">
        {[-1, 1].map((seite) => (
          <g key={seite}>
            <path d={`M${seite * 12} -8 Q${seite * 34} -18 ${seite * 40} -34`} />
            <path d={`M${seite * 14} 0 Q${seite * 38} 0 ${seite * 46} -8`} />
            <path d={`M${seite * 12} 8 Q${seite * 34} 18 ${seite * 40} 32`} />
            <path d={`M${seite * 5} -36 L${seite * 12} -50`} />
          </g>
        ))}
      </g>
      <ellipse cx="0" cy="24" rx="17" ry="28" fill={farbe} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="0" cy="-6" rx="12" ry="12" fill={farbe} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="0" cy="-28" rx="8" ry="10" fill={farbe} stroke={F.linie} strokeWidth="3" />
      <path d="M-10 18 L10 18 M-12 30 L12 30 M-9 42 L9 42" stroke={F.tief} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** Einfacher Kopf mit Schultern von vorn (Mitte des Kopfes bei 0, 0); `haar` färbt das Haar. */
export function Person({ haar = F.petrolHell, s = 1 }: { haar?: string; s?: number }) {
  return (
    <g transform={`scale(${s})`}>
      <path d="M-62 112 Q-62 58 0 58 Q62 58 62 112 Z" {...KONTUR} fill={F.petrol} />
      <circle cx="0" cy="0" r="44" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M-46 4 Q-50 -52 0 -50 Q50 -52 46 4 Q36 -24 0 -26 Q-36 -24 -46 4 Z" fill={haar} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

/** Großzeh von oben, Spitze oben, Mitte bei x. */
export function Zeh({ x, unten = 620 }: { x: number; unten?: number }) {
  return (
    <path
      d={`M${x - 110} ${unten} L${x - 110} 260 C${x - 110} 150 ${x - 60} 100 ${x} 100 C${x + 60} 100 ${x + 110} 150 ${x + 110} 260 L${x + 110} ${unten}`}
      fill={F.petrol}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** Nagelplatte mit Halbmond, Mitte bei x. */
export function Nagel({ x }: { x: number }) {
  return (
    <g>
      <path
        d={`M${x - 80} 410 L${x - 80} 200 C${x - 80} 152 ${x - 42} 132 ${x} 132 C${x + 42} 132 ${x + 80} 152 ${x + 80} 200 L${x + 80} 410 Q${x} 428 ${x - 80} 410 Z`}
        fill={F.petrolHell}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d={`M${x - 60} 408 Q${x} 360 ${x + 60} 408`} fill="none" stroke={F.linie} strokeWidth="3" opacity="0.6" />
    </g>
  );
}
