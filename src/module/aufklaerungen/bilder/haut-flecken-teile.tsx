import type { ReactNode } from 'react';
import { F, KONTUR } from './bausteine';

// Gemeinsame Formen für seborrhoisches Ekzem, Kleiepilz und Weißfleckenkrankheit
// (daten/haut-flecken.ts). Kein default-Export: Diese Datei ist keine eigene Zeichnung.
// Zeichen ohne eigene Lage sitzen um (0, 0) und passen in eine Kachel (etwa ±80).

/**
 * Oberkörper von vorn oder hinten (ohne Gesicht), Mitte bei (0, 0): Kopf oben bis −250,
 * Schultern bei −120, Hüfte bei 200, etwa ±150 breit. `haut` ist die Hautfarbe; `children`
 * liegen auf dem Rumpf und werden auf ihn beschnitten (Flecken).
 */
export function Rumpf({ id, haut = F.petrol, children }: { id: string; haut?: string; children?: ReactNode }) {
  const rumpf = 'M-118 -112 Q-40 -132 0 -132 Q40 -132 118 -112 Q146 -100 150 -60 L120 40 Q104 120 108 200 L-108 200 Q-104 120 -120 40 L-150 -60 Q-146 -100 -118 -112 Z';
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={rumpf} />
        </clipPath>
      </defs>
      <path d="M-150 -60 L-170 120 M150 -60 L170 120" stroke={F.linie} strokeWidth="44" strokeLinecap="round" />
      <path d="M-150 -60 L-170 120 M150 -60 L170 120" stroke={haut} strokeWidth="36" strokeLinecap="round" />
      <rect x="-26" y="-160" width="52" height="40" fill={haut} stroke={F.linie} strokeWidth="4" />
      <circle cx="0" cy="-200" r="50" fill={haut} stroke={F.linie} strokeWidth="4" />
      <path d={rumpf} fill={haut} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={rumpf} {...KONTUR} />
    </g>
  );
}

/** Rote, schuppende Stelle: Rötung mit gelblichen Schuppen darauf. */
export function Ekzemfleck({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  const schuppen: [number, number][] = [
    [-0.45, -0.2],
    [0.1, -0.35],
    [0.45, 0.05],
    [-0.15, 0.3],
    [0.3, 0.4],
  ];
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={F.kupfer} opacity="0.85" />
      {schuppen.map(([fx, fy]) => (
        <ellipse
          key={`${fx}-${fy}`}
          cx={cx + fx * rx}
          cy={cy + fy * ry}
          rx={Math.max(4, rx * 0.2)}
          ry={Math.max(3, ry * 0.16)}
          fill={F.kupferHell}
        />
      ))}
    </g>
  );
}

/** Hefepilz-Zellen: ovale Zellen, eine mit Knospe; um (x, y). */
export function Hefe({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={F.creme} stroke={F.tief} strokeWidth="2">
      <ellipse cx="0" cy="0" rx="11" ry="8" />
      <circle cx="13" cy="-6" r="5" />
      <ellipse cx="-20" cy="5" rx="9" ry="7" />
    </g>
  );
}

/** Shampoo- oder Lotionflasche, aufrecht, Mitte bei (0, 0), etwa 90 breit und 160 hoch. */
export function Flasche({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g>
      <rect x="-14" y="-82" width="28" height="22" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      <path d="M-40 -48 Q-40 -60 -26 -60 L26 -60 Q40 -60 40 -48 L44 62 Q44 76 30 76 L-30 76 Q-44 76 -44 62 Z" {...KONTUR} fill={farbe} />
      <rect x="-28" y="-14" width="56" height="44" rx="8" fill={F.creme} opacity="0.85" />
      <ellipse cx="-8" cy="8" rx="9" ry="6" fill={F.petrol} />
      <circle cx="10" cy="2" r="4" fill={F.petrol} />
    </g>
  );
}

/** Sonne mit Strahlen, Mitte bei (0, 0), Radius etwa 60. */
export function Sonne({ r = 30 }: { r?: number }) {
  const strahlen = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <g>
      {strahlen.map((w) => (
        <line
          key={w}
          x1={Math.cos(w) * (r + 10)}
          y1={Math.sin(w) * (r + 10)}
          x2={Math.cos(w) * (r + 26)}
          y2={Math.sin(w) * (r + 26)}
          stroke={F.kupferHell}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <circle cx="0" cy="0" r={r} fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}
