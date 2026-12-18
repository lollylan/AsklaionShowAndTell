import { F, KONTUR } from './bausteine';

// Gemeinsame Formen der Ohrenschmalz-Zeichnungen. Kein default-Export: Diese Datei ist keine
// eigene Zeichnung.

/** x-Lage des Trommelfells im Ohrschnitt. */
export const TROMMELFELL_X = 510;

/**
 * Schnitt durch das Ohr, waagerecht, Gehörgang auf Höhe `c`: links die Ohrmuschel, der
 * Gehörgang (60 hoch) führt bis zum Trommelfell, dahinter das Mittelohr. Belegt etwa
 * x 40–690 und y c−112 bis c+112.
 */
export function Ohrschnitt({ c }: { c: number }) {
  return (
    <g>
      <rect x="130" y={c - 100} width="560" height="200" rx="30" fill={F.petrol} />
      {/* Ohrmuschel */}
      <path d={`M150 ${c - 96} C100 ${c - 126} 40 ${c - 90} 42 ${c - 10} C44 ${c + 60} 90 ${c + 106} 150 ${c + 96}`} {...KONTUR} fill={F.petrolHell} />
      {/* Gehörgang */}
      <rect x="44" y={c - 30} width={TROMMELFELL_X - 44} height="60" fill={F.tief} />
      <path d={`M48 ${c - 30} L${TROMMELFELL_X - 4} ${c - 30} M48 ${c + 30} L${TROMMELFELL_X - 4} ${c + 30}`} {...KONTUR} />
      {/* Mittelohr mit Gehörknöchelchen */}
      <path
        d={`M${TROMMELFELL_X + 4} ${c - 48} C560 ${c - 72} 626 ${c - 60} 634 ${c - 8} C642 ${c + 40} 594 ${c + 62} ${TROMMELFELL_X + 4} ${c + 48} Z`}
        fill={F.petrolDunkel}
        stroke={F.leise}
        strokeWidth="3"
      />
      <g stroke={F.creme} strokeLinecap="round" fill="none">
        <path d={`M${TROMMELFELL_X + 2} ${c} L${TROMMELFELL_X + 40} ${c - 30}`} strokeWidth="7" />
        <path d={`M${TROMMELFELL_X + 60} ${c - 28} L${TROMMELFELL_X + 94} ${c - 4}`} strokeWidth="5" />
      </g>
      <circle cx={TROMMELFELL_X + 50} cy={c - 34} r="11" fill={F.creme} />
      {/* Trommelfell */}
      <path d={`M${TROMMELFELL_X} ${c - 36} Q${TROMMELFELL_X - 10} ${c} ${TROMMELFELL_X} ${c + 36}`} fill="none" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/** Wattestäbchen waagerecht, Spitze rechts bei (x, y), 240 lang. */
export function Wattestaebchen({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x - 218} y1={y} x2={x - 20} y2={y} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx={x - 218} cy={y} rx="22" ry="13" fill={F.creme} stroke={F.leise} strokeWidth="2" />
      <ellipse cx={x - 20} cy={y} rx="22" ry="13" fill={F.creme} stroke={F.leise} strokeWidth="2" />
    </g>
  );
}

/** Fläschchen mit Pipette um (0, 0), etwa 70 breit und 150 hoch; darunter ein Tropfen. */
export function Oelflasche() {
  return (
    <g>
      <path d="M-34 -10 Q-34 -24 -20 -24 L20 -24 Q34 -24 34 -10 L34 60 Q34 70 24 70 L-24 70 Q-34 70 -34 60 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
      <path d="M-30 14 L30 14 L30 60 Q30 66 24 66 L-24 66 Q-30 66 -30 60 Z" fill="#c9a24a" opacity="0.8" />
      <rect x="-14" y="-40" width="28" height="18" rx="3" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      <path d="M-12 -40 Q-14 -70 0 -72 Q14 -70 12 -40 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Öltropfen um (x, y). */
export function Oeltropfen({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y - 14} C${x} ${y - 14} ${x - 10} ${y} ${x - 10} ${y + 4} A10 10 0 0 0 ${x + 10} ${y + 4} C${x + 10} ${y} ${x} ${y - 14} ${x} ${y - 14} Z`}
      fill="#e2c46e"
      stroke={F.linie}
      strokeWidth="2.5"
    />
  );
}

/** Hörgerät hinter dem Ohr um (0, 0), etwa 90 hoch. */
export function Hoergeraet() {
  return (
    <g>
      <path d="M-6 -52 C34 -56 50 -14 30 30 C24 44 4 44 6 28 C18 -6 12 -32 -14 -34 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M-8 -44 C-40 -48 -50 -10 -36 20" {...KONTUR} strokeWidth="4" />
      <ellipse cx="-34" cy="30" rx="12" ry="10" fill={F.creme} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}
