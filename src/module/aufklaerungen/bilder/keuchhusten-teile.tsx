import { F, KONTUR } from './bausteine';

// Gemeinsame Formen der Zeichnungen zu Keuchhusten, Pseudokrupp, Heiserkeit und
// Gehörgangsentzündung. Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/** Kopf mit Schultern von vorn, Kopfmitte bei (x, y); `g` skaliert (1 = Kopf 44 im Radius). */
export function Bueste({ x, y, g = 1, farbe = F.petrolHell }: { x: number; y: number; g?: number; farbe?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${g})`}>
      <path d="M-92 150 C-92 86 -52 60 0 60 C52 60 92 86 92 150 Z" {...KONTUR} fill={farbe} />
      <circle cx="0" cy="0" r="44" {...KONTUR} fill={F.creme} />
    </g>
  );
}

/** Durchgestrichen: schräger Kupferstrich über ein Symbol um (x, y). */
export function Strich({ x, y, r = 62 }: { x: number; y: number; r?: number }) {
  return <path d={`M${x - r} ${y + r} L${x + r} ${y - r}`} stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />;
}

/** Nummer im Kupferkreis um (x, y). */
export function Nummer({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="24" fill={F.kupfer} />
      <text x={x} y={y + 9} textAnchor="middle" fontSize="26" fontWeight="700" fill={F.creme}>
        {n}
      </text>
    </g>
  );
}
