import { F, KONTUR } from './bausteine';

// Gemeinsame Formen für Norovirus, Clostridien-Durchfall, MRSA und Mundsoor
// (daten/infekte-darm-keime.ts). Kein default-Export: Diese Datei ist keine eigene Zeichnung.
// Alle Zeichen ohne eigene Lage sitzen um (0, 0) und passen in eine Kachel (etwa ±80).

/** Virus als kleiner Kreis mit Noppen. */
export function Virus({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  const noppen = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      {noppen.map((w) => {
        const b = (w * Math.PI) / 180;
        return <circle key={w} cx={x + Math.cos(b) * (r + 4)} cy={y + Math.sin(b) * (r + 4)} r={r * 0.28} fill={F.kupferHell} />;
      })}
      <circle cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2" />
    </g>
  );
}

/** Stäbchenbakterium, Mitte bei (x, y), um `w` Grad gedreht. */
export function Staebchen({ x, y, w = 0, farbe = F.kupfer, rand = F.kupferHell }: { x: number; y: number; w?: number; farbe?: string; rand?: string }) {
  return <rect x={x - 17} y={y - 7} width="34" height="14" rx="7" fill={farbe} stroke={rand} strokeWidth="2.5" transform={`rotate(${w} ${x} ${y})`} />;
}

/** Kugelbakterien als kleine Traube (Staphylokokken), Mitte bei (x, y). */
export function Traube({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const kugeln: [number, number][] = [
    [-9, -8],
    [7, -9],
    [-14, 5],
    [1, 3],
    [14, 6],
    [-5, 16],
    [9, 18],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2">
      {kugeln.map(([kx, ky]) => (
        <circle key={`${kx}-${ky}`} cx={kx} cy={ky} r="7.5" />
      ))}
    </g>
  );
}

/** Häkchen im Kreis (in Ordnung). Bleibt in gespiegelten Zeichnungen aufrecht. */
export function Haken({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g className="zeichnung__aufrecht">
      <circle cx={x} cy={y} r={r} fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <path d={`M${x - r * 0.45} ${y} L${x - r * 0.1} ${y + r * 0.38} L${x + r * 0.5} ${y - r * 0.36}`} fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Kreuz im Kreis (nicht geeignet). */
export function Kreuz({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  const a = r * 0.4;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <path d={`M${x - a} ${y - a} L${x + a} ${y + a} M${x + a} ${y - a} L${x - a} ${y + a}`} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/** Wasserhahn, Auslauf nach unten bei (0, 0); das Wasser fällt von dort nach unten. */
export function Wasserhahn() {
  return (
    <g>
      <path d="M-70 -46 L-14 -46 Q14 -46 14 -18 L14 0 L-14 0 L-14 -14 Q-14 -20 -20 -20 L-70 -20 Z" {...KONTUR} fill={F.leise} />
      <path d="M-40 -46 L-40 -66 M-58 -68 L-22 -68" {...KONTUR} strokeWidth="7" />
    </g>
  );
}

/** Waschmaschine von vorn, um (0, 0), 150 breit und 180 hoch. */
export function Waschmaschine() {
  return (
    <g>
      <rect x="-75" y="-90" width="150" height="180" rx="14" {...KONTUR} fill={F.petrol} />
      <path d="M-75 -54 L75 -54" {...KONTUR} />
      <circle cx="48" cy="-72" r="8" fill={F.kupferHell} />
      <rect x="-60" y="-82" width="58" height="20" rx="4" fill={F.tief} />
      <circle cx="0" cy="18" r="52" {...KONTUR} fill={F.tief} />
      <path d="M-46 28 q11.5 -10 23 0 t23 0 t23 0 t23 0 L44 40 A48 48 0 0 1 -44 40 Z" fill={F.petrolHell} />
    </g>
  );
}

/** Toilette von der Seite, um (0, 0), etwa 150 breit und 170 hoch. */
export function Toilette() {
  return (
    <g>
      <rect x="-70" y="-86" width="46" height="96" rx="8" {...KONTUR} fill={F.petrol} />
      <rect x="-32" y="-8" width="104" height="18" rx="9" {...KONTUR} fill={F.creme} />
      <path d="M-24 10 L66 10 Q60 56 14 62 L14 84 L-36 84 L-30 40 Q-30 20 -24 10 Z" {...KONTUR} fill={F.petrolHell} />
    </g>
  );
}

/** Kochtopf mit Deckel und Dampf, um (0, 0), etwa ±80 breit. */
export function Topf() {
  return (
    <g>
      <path d="M-30 -52 Q-38 -66 -30 -80 M0 -52 Q-8 -68 0 -84 M30 -52 Q22 -66 30 -80" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <path d="M-62 -20 L62 -20 L56 52 Q54 62 44 62 L-44 62 Q-54 62 -56 52 Z" {...KONTUR} fill={F.petrol} />
      <path d="M-70 -20 L70 -20" {...KONTUR} strokeWidth="8" />
      <path d="M-14 -34 L14 -34" {...KONTUR} strokeWidth="8" />
      <path d="M-62 0 L-84 0 M62 0 L84 0" {...KONTUR} strokeWidth="8" />
    </g>
  );
}

/** Schräger Strich „nicht“, quer über eine Kachel um (x, y). */
export function Durchgestrichen({ x, y, r = 84 }: { x: number; y: number; r?: number }) {
  return <path d={`M${x - r} ${y + r * 0.8} L${x + r} ${y - r * 0.8}`} stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />;
}

/** Zahnbürste schräg, um (0, 0), etwa ±70 breit. */
export function Zahnbuerste({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g transform="rotate(-24)">
      <rect x="-78" y="-8" width="150" height="16" rx="8" {...KONTUR} fill={farbe} />
      <rect x="34" y="-30" width="40" height="22" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <path d="M44 -30 L44 -8 M54 -30 L54 -8 M64 -30 L64 -8" stroke={F.leise} strokeWidth="2" />
    </g>
  );
}

/** Trinkglas mit Flüssigkeit, um (0, 0), etwa 80 breit und 120 hoch. */
export function Glas({ inhalt = F.petrolHell }: { inhalt?: string }) {
  return (
    <g>
      <path d="M-34 -10 L34 -10 L28 56 L-28 56 Z" fill={inhalt} />
      <path d="M-40 -60 L40 -60 L30 60 L-30 60 Z" {...KONTUR} />
    </g>
  );
}

/** Obere Zahnreihe mit Zahnfleischplatte (Zahnprothese), um (0, 0), etwa ±75 breit. */
export function Prothese() {
  return (
    <g>
      <path d="M-76 -6 Q0 -70 76 -6 L76 10 L-76 10 Z" {...KONTUR} fill={F.kupferHell} />
      {[-66, -42, -18, 6, 30, 54].map((zx) => (
        <rect key={zx} x={zx} y="4" width="22" height="34" rx="7" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      ))}
    </g>
  );
}
