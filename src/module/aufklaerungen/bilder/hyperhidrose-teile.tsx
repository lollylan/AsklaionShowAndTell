import { F } from './bausteine';

// Gemeinsame Formen der Zeichnungen zu starkem Schwitzen (hyperhidrose*.tsx).
// Kein default-Export: Diese Datei ist keine eigene Zeichnung.

type Strich = [number, number][];

/** Glieder der Figur als Linienzüge (Mitte oben bei x = 0, Kopf ab y = 14, Füße bei etwa y = 600). */
const GLIEDER: { punkte: Strich; breite: number }[] = [
  { punkte: [[0, 100], [0, 140]], breite: 30 },
  { punkte: [[0, 170], [0, 320]], breite: 130 },
  { punkte: [[-58, 160], [-96, 270], [-112, 372]], breite: 40 },
  { punkte: [[58, 160], [96, 270], [112, 372]], breite: 40 },
  { punkte: [[-30, 350], [-40, 586]], breite: 50 },
  { punkte: [[30, 350], [40, 586]], breite: 50 },
  { punkte: [[-40, 600], [-70, 602]], breite: 30 },
  { punkte: [[40, 600], [70, 602]], breite: 30 },
];

function linie(p: Strich) {
  return p.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
}

/** Ein Schweißtropfen, Spitze oben, um (x, y). */
export function Tropfen({ x, y, gross = 1 }: { x: number; y: number; gross?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${gross})`}
      d="M0 -15 C6 -5 10 1 10 7 A10 10 0 0 1 -10 7 C-10 1 -6 -5 0 -15 Z"
      fill={F.kupferHell}
      stroke={F.kupfer}
      strokeWidth="2"
    />
  );
}

export type Stelle = 'stirn' | 'achseln' | 'haende' | 'fuesse' | 'koerper';

/** Wo die Tropfen sitzen, je Stelle (Koordinaten der Figur). */
export const TROPFEN: Record<Stelle, [number, number][]> = {
  stirn: [[-20, 38], [16, 30]],
  achseln: [[-64, 222], [64, 222]],
  haende: [[-120, 414], [-100, 430], [120, 414], [100, 430]],
  fuesse: [[-66, 630], [-40, 634], [66, 630], [40, 634]],
  koerper: [[-30, 230], [26, 270], [-18, 300], [-100, 300], [100, 300], [-36, 450], [38, 500], [-30, 110], [30, 120]],
};

/**
 * Stehende Figur von vorn. Mitte oben bei (0, 0), etwa 260 breit und 620 hoch; mit transform
 * verschieben und skalieren. `stellen` setzt Tropfen, `klasse` gibt jeder Stelle eine eigene
 * Gruppe `<klasse>-<stelle>` für die Bewegung.
 */
export function Figur({ stellen = [], klasse }: { stellen?: Stelle[]; klasse?: string }) {
  return (
    <g>
      <g stroke={F.linie} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {GLIEDER.map((g, i) => (
          <path key={i} d={linie(g.punkte)} strokeWidth={g.breite + 8} />
        ))}
      </g>
      <circle cx="0" cy="60" r="50" fill={F.linie} />
      <g stroke={F.petrol} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {GLIEDER.map((g, i) => (
          <path key={i} d={linie(g.punkte)} strokeWidth={g.breite} />
        ))}
      </g>
      <circle cx="0" cy="60" r="46" fill={F.petrol} />
      {stellen.map((s) => (
        <g key={s} className={klasse ? `${klasse}-${s}` : undefined}>
          {TROPFEN[s].map(([x, y]) => (
            <Tropfen key={`${x}-${y}`} x={x} y={y} />
          ))}
        </g>
      ))}
    </g>
  );
}
