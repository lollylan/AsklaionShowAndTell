import { F, KONTUR } from './bausteine';

// Gemeinsame Formen für Diabetes Typ 1, Hepatitis und Blutarmut (daten/stoffwechsel-blut.ts).
// Kein default-Export: Diese Datei ist keine eigene Zeichnung. Alle Formen um (0, 0).

/** Leber von vorn (große Seite links im Bild), etwa 500 breit und 280 hoch, Mitte um (0, 0). */
export const LEBER =
  'M-240 -40 C-250 -120 -140 -150 10 -140 C150 -132 250 -120 250 -70 C250 -30 190 0 110 40 C30 80 -40 130 -110 130 C-200 130 -232 50 -240 -40 Z';

/** Leber in beliebiger Größe. */
export function Leber({ s = 1, fuellung = F.petrol, rand = F.linie }: { s?: number; fuellung?: string; rand?: string }) {
  return (
    <path
      d={LEBER}
      transform={`scale(${s})`}
      fill={fuellung}
      stroke={rand}
      strokeWidth={4 / s}
      strokeLinejoin="round"
    />
  );
}

/** Virus: Kugel mit Stacheln. */
export function Virus({ r = 16, farbe = F.kupfer }: { r?: number; farbe?: string }) {
  const stacheln = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g>
      {stacheln.map((w) => (
        <g key={w} transform={`rotate(${w})`}>
          <line x1="0" y1={-r} x2="0" y2={-r - 8} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
          <circle cx="0" cy={-r - 10} r="3.5" fill={F.linie} />
        </g>
      ))}
      <circle cx="0" cy="0" r={r} fill={farbe} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Rotes Blutkörperchen von oben, eingedellte Mitte. `blass` für Blutarmut. */
export function Blutkoerperchen({ r = 26, blass = false }: { r?: number; blass?: boolean }) {
  return (
    <g>
      <circle
        r={r}
        fill={blass ? F.kupferHell : F.kupfer}
        fillOpacity={blass ? 0.35 : 1}
        stroke={F.kupferHell}
        strokeOpacity={blass ? 0.7 : 1}
        strokeWidth="3"
      />
      <circle r={r * 0.42} fill={blass ? F.tief : F.kupferHell} fillOpacity={blass ? 0.6 : 0.45} />
    </g>
  );
}

/** Blutstropfen, Spitze oben. */
export function Tropfen({ h = 90, farbe = F.kupfer }: { h?: number; farbe?: string }) {
  const b = h * 0.36;
  return (
    <path
      d={`M0 ${-h / 2} C0 ${-h / 2} ${-b} ${h * 0.02} ${-b} ${h * 0.14} A${b} ${b} 0 0 0 ${b} ${h * 0.14} C${b} ${h * 0.02} 0 ${-h / 2} 0 ${-h / 2} Z`}
      fill={farbe}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Spritze, waagerecht, Nadel nach rechts; etwa 170 lang. */
export function Spritze() {
  return (
    <g>
      <rect x="-60" y="-18" width="100" height="36" rx="5" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <rect x="-30" y="-18" width="70" height="36" fill={F.kupferHell} fillOpacity="0.55" />
      <path d="M-60 -18 L-60 18" {...KONTUR} />
      <path d="M-60 0 L-86 0 M-86 -20 L-86 20" {...KONTUR} />
      <path d="M40 -8 L52 -8 L52 8 L40 8" {...KONTUR} />
      <path d="M52 0 L90 0" {...KONTUR} strokeWidth="3" />
      <path d="M-20 -18 L-20 -6 M0 -18 L0 -6 M20 -18 L20 -6" stroke={F.linie} strokeWidth="2.5" />
    </g>
  );
}

/** Tablette als Kapsel, schräg. */
export function Kapsel({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g transform="rotate(-30)">
      <path d="M0 -22 L-38 -22 A22 22 0 0 0 -38 22 L0 22 Z" fill={farbe} stroke={F.linie} strokeWidth="4" />
      <path d="M0 -22 L38 -22 A22 22 0 0 1 38 22 L0 22 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Niere als Bohne, Einbuchtung rechts. */
export function Niere() {
  return (
    <path
      d="M10 -62 C-40 -70 -66 -30 -62 6 C-58 50 -26 70 10 62 C34 56 36 34 22 22 C10 12 10 -12 22 -22 C36 -34 38 -56 10 -62 Z"
      fill={F.petrol}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Flamme für Entzündung. */
export function Flamme() {
  return (
    <g>
      <path
        d="M0 -66 C24 -36 52 -16 44 22 C38 52 18 64 0 64 C-18 64 -40 52 -44 22 C-48 -8 -26 -20 -18 -44 C-4 -28 -2 -12 4 -6 C12 -20 10 -42 0 -66 Z"
        fill={F.kupfer}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M0 10 C14 22 18 36 10 48 C4 56 -8 56 -14 46 C-20 34 -8 24 0 10 Z" fill={F.kupferHell} />
    </g>
  );
}

/** Herz, etwa 110 breit. */
export function Herz({ farbe = F.kupfer }: { farbe?: string }) {
  return (
    <path
      d="M0 46 C-30 22 -56 2 -56 -22 C-56 -42 -42 -54 -26 -54 C-12 -54 -4 -44 0 -36 C4 -44 12 -54 26 -54 C42 -54 56 -42 56 -22 C56 2 30 22 0 46 Z"
      fill={farbe}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Glas mit Getränk. */
export function Glas() {
  return (
    <g>
      <path d="M-34 -56 L34 -56 L26 56 L-26 56 Z" fill="none" stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M-30 -10 L30 -10 L26 52 L-26 52 Z" fill={F.kupferHell} fillOpacity="0.7" />
    </g>
  );
}
