// Farbtafeln nach dem Prinzip von Ishihara, aber selbst erzeugt: Ein Kreis aus Punkten
// verschiedener Größe, in dem eine Zahl aus Punkten einer anderen Farbe steht. Figur und Grund
// haben dieselbe Helligkeit und unterscheiden sich nur im Farbton – entlang der Rot-Grün-Achse
// (Tafeln „rg“) oder nur in der Erregung der Blauzapfen („bg“). Die Probetafel unterscheidet sich zusätzlich in
// der Helligkeit, die erkennt jeder. Aus derselben Saat entsteht auf beiden Bildschirmen dieselbe
// Tafel.

import { TAFEL_ARTEN, zufall, type TafelArt } from './daten';

export interface Punkt {
  x: number;
  y: number;
  r: number;
  farbe: string;
}

export interface Tafel {
  art: TafelArt;
  zahl: number;
  punkte: Punkt[];
}

/** Halbmesser der Tafel in Pixeln der Bühne. */
export const TAFEL_R = 430;

// Ziffern als Linienzüge in einem Feld 60 × 100 (y nach unten), gezeichnet mit dicker Feder.
type Linie = [number, number][];

const oval = (cx: number, cy: number, rx: number, ry: number, n = 28): Linie =>
  Array.from({ length: n + 1 }, (_, i) => {
    const w = (i / n) * Math.PI * 2;
    return [cx + rx * Math.cos(w), cy + ry * Math.sin(w)];
  });

const SECHS: Linie = [
  [48, 8], [34, 3], [19, 9], [9, 28], [6, 56], [10, 82], [24, 96], [40, 95], [52, 82], [53, 64],
  [44, 50], [28, 47], [14, 54], [7, 66],
];

const ZIFFERN: Linie[][] = [
  [oval(30, 50, 24, 46)],
  [[[12, 24], [34, 4], [34, 96]]],
  [[[7, 26], [12, 11], [26, 3], [41, 5], [52, 17], [51, 33], [40, 50], [7, 96], [56, 96]]],
  [
    [[7, 13], [22, 3], [40, 4], [52, 16], [50, 33], [37, 45], [23, 47]],
    [[37, 47], [52, 60], [54, 79], [42, 94], [22, 96], [6, 86]],
  ],
  [[[44, 96], [44, 4], [4, 68], [58, 68]]],
  [[[52, 4], [14, 4], [9, 44], [27, 37], [43, 40], [54, 55], [54, 78], [42, 94], [22, 96], [6, 86]]],
  [SECHS],
  [[[4, 4], [56, 4], [24, 96]]],
  [oval(30, 25, 20, 21), oval(30, 72, 25, 24)],
  [SECHS.map(([x, y]) => [60 - x, 100 - y] as [number, number])],
];

const FEDER = 15;
const ZIFFER_BREITE = 60;
const ZIFFER_ABSTAND = 26;

function abstandZurStrecke(px: number, py: number, a: [number, number], b: [number, number]) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = dx * dx + dy * dy;
  const t = l === 0 ? 0 : Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l));
  return Math.hypot(px - (a[0] + t * dx), py - (a[1] + t * dy));
}

/** Liegt der Punkt (Tafelkoordinaten, Mitte 0/0) in der Zahl? */
function inZahl(zahl: number, x: number, y: number): boolean {
  const ziffern = String(zahl).split('').map(Number);
  const breite = ziffern.length * ZIFFER_BREITE + (ziffern.length - 1) * ZIFFER_ABSTAND;
  // Die Zahl ist etwa 1,1-mal so hoch wie der Halbmesser der Tafel.
  const mass = (TAFEL_R * 1.12) / 100;
  const u = x / mass + breite / 2;
  const v = y / mass + 50;
  return ziffern.some((z, i) => {
    const ux = u - i * (ZIFFER_BREITE + ZIFFER_ABSTAND);
    if (ux < -FEDER || ux > ZIFFER_BREITE + FEDER) return false;
    return ZIFFERN[z].some((linie) =>
      linie.some((p, k) => k > 0 && abstandZurStrecke(ux, v, linie[k - 1], p) <= FEDER / 2),
    );
  });
}

// ---------- Farben (CIELAB → sRGB) ----------

function labZuLinear(l: number, a: number, b: number): number[] {
  const fy = (l + 16) / 116;
  const fx = fy + a / 500;
  const fz = fy - b / 200;
  const f = (t: number) => (t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787);
  // Weißpunkt D65
  const X = 0.95047 * f(fx);
  const Y = 1.0 * f(fy);
  const Z = 1.08883 * f(fz);
  return [
    3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z,
    -0.969266 * X + 1.8760108 * Y + 0.041556 * Z,
    0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z,
  ];
}

function linearZuHex(lin: number[]): string {
  return (
    '#' +
    lin
      .map((c) => {
        const s = c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
        return Math.round(Math.max(0, Math.min(1, s)) * 255)
          .toString(16)
          .padStart(2, '0');
      })
      .join('')
  );
}

type Bereich = [number, number];
interface Farbraum {
  l: Bereich;
  a: Bereich;
  b: Bereich;
}

const FARBEN: Record<TafelArt, { figur: Farbraum; grund: Farbraum }> = {
  // Figur kräftig orange, Grund hell graublau: Der Helligkeitsunterschied trägt allein.
  probe: {
    figur: { l: [48, 58], a: [30, 42], b: [38, 52] },
    grund: { l: [74, 84], a: [-6, 2], b: [-8, 4] },
  },
  // Orange-rot gegen oliv-grün bei gleicher Helligkeit.
  rg: {
    figur: { l: [56, 72], a: [18, 34], b: [26, 44] },
    grund: { l: [56, 72], a: [-24, -8], b: [26, 44] },
  },
  // Wird nicht über Lab-Bereiche gezogen, sondern über blauGelb() (S-Zapfen-Achse).
  bg: {
    figur: { l: [0, 0], a: [0, 0], b: [0, 0] },
    grund: { l: [0, 0], a: [0, 0], b: [0, 0] },
  },
};

const labZuHex = (l: number, a: number, b: number) => linearZuHex(labZuLinear(l, a, b));

// Blau-Gelb: Für Menschen ohne Blauzapfen (Tritanopie) liegen Farben gleich, die sich nur in der
// Erregung der S-Zapfen unterscheiden. Die Figur ist deshalb der Grundton plus ein Schritt in
// genau dieser Richtung (lineares RGB → LMS nach Viénot, Brettel, Mollon 1999).
const RGB_ZU_LMS = [
  [17.8824, 43.5161, 4.11935],
  [3.45565, 27.1554, 3.86714],
  [0.0299566, 0.184309, 1.46709],
];
const S_RICHTUNG = (() => {
  const [[a, b, c], [d, e, f], [g, h, i]] = RGB_ZU_LMS;
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  // Dritte Spalte der Umkehrmatrix: lineares RGB, das nur S ändert (um 1).
  return [(b * f - c * e) / det, -(a * f - c * d) / det, (a * e - b * d) / det];
})();

function blauGelb(r: () => number, figur: boolean): string {
  const grund = labZuLinear(60 + r() * 12, r() * 8, 12 + r() * 12);
  if (!figur) return linearZuHex(grund);
  const s = RGB_ZU_LMS[2].reduce((summe, w, k) => summe + w * grund[k], 0);
  const schritt = s * (0.9 + r() * 0.4);
  return linearZuHex(grund.map((x, k) => x + schritt * S_RICHTUNG[k]));
}

const ziehe = (r: () => number, [von, bis]: Bereich) => von + r() * (bis - von);

/** Zahl einer Tafel: Probetafel 12, sonst zwei- oder einstellig, ohne Null. */
function zahlFuer(r: () => number, art: TafelArt, nr: number): number {
  if (art === 'probe') return 12;
  // Jede dritte Tafel einstellig, damit nicht jede Antwort zweistellig ist.
  if (nr % 3 === 1) return 2 + Math.floor(r() * 8);
  const zehner = 1 + Math.floor(r() * 9);
  const einer = 1 + Math.floor(r() * 9);
  return zehner * 10 + einer;
}

/** Tafel Nummer `nr` (ab 0) zur Saat. Rechnet einige Millisekunden, also zwischenspeichern. */
export function erzeugeTafel(saat: number, nr: number): Tafel {
  const art = TAFEL_ARTEN[nr] ?? 'rg';
  const r = zufall(saat * 977 + nr * 104729 + 1);
  const zahl = zahlFuer(r, art, nr);
  const farben = FARBEN[art];

  // Kreise dicht packen: große zuerst, dann immer kleinere in die Lücken.
  const punkte: Punkt[] = [];
  const ZELLE = 40;
  const raster = new Map<string, Punkt[]>();
  const schluessel = (x: number, y: number) =>
    `${Math.floor(x / ZELLE)}:${Math.floor(y / ZELLE)}`;
  const frei = (x: number, y: number, rad: number) => {
    const cx = Math.floor(x / ZELLE);
    const cy = Math.floor(y / ZELLE);
    for (let i = cx - 1; i <= cx + 1; i++) {
      for (let k = cy - 1; k <= cy + 1; k++) {
        for (const p of raster.get(`${i}:${k}`) ?? []) {
          if (Math.hypot(p.x - x, p.y - y) < p.r + rad + 2.5) return false;
        }
      }
    }
    return true;
  };

  const GROESSEN = [17, 15, 13, 11.5, 10, 8.5, 7, 6];
  for (const groesse of GROESSEN) {
    const versuche = groesse > 12 ? 2200 : 4200;
    for (let v = 0; v < versuche; v++) {
      const w = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * (TAFEL_R - groesse - 4);
      const x = Math.cos(w) * d;
      const y = Math.sin(w) * d;
      const rad = groesse * (0.88 + r() * 0.24);
      if (!frei(x, y, rad)) continue;
      const figur = inZahl(zahl, x, y);
      const raum = figur ? farben.figur : farben.grund;
      const farbe =
        art === 'bg'
          ? blauGelb(r, figur)
          : labZuHex(ziehe(r, raum.l), ziehe(r, raum.a), ziehe(r, raum.b));
      const p = { x, y, r: rad, farbe };
      punkte.push(p);
      const s = schluessel(x, y);
      raster.set(s, [...(raster.get(s) ?? []), p]);
    }
  }
  return { art, zahl, punkte };
}

const ablage = new Map<string, Tafel>();

/** Wie erzeugeTafel, aber jede Tafel wird nur einmal gerechnet. */
export function tafel(saat: number, nr: number): Tafel {
  const s = `${saat}:${nr}`;
  let t = ablage.get(s);
  if (!t) {
    t = erzeugeTafel(saat, nr);
    if (ablage.size > 60) ablage.clear();
    ablage.set(s, t);
  }
  return t;
}
