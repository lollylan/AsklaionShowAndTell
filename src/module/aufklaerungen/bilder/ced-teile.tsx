import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile } from './bausteine';

// Gemeinsame Formen für die Zeichnungen der Magen-Darm-Themen aus daten/darm-chronisch.ts
// (CED, Zöliakie und Laktose, Magengeschwür). Kein default-Export: keine eigene Zeichnung.

/**
 * Dickdarm von vorn, um (0, 0), etwa ±115 breit und −140 bis +205 hoch. Die rechte Körperseite
 * liegt im Bild links (Blinddarm links unten), der Enddarm endet unten in der Mitte.
 */
export const DICKDARM =
  'M-100 92 L-100 -100 Q-100 -122 -78 -122 L78 -122 Q100 -122 100 -100 L100 52 C100 104 36 96 28 132 L26 196';

/** Derselbe Weg rückwärts, vom After nach oben – für eine Entzündung, die vom Enddarm aufsteigt. */
export const DICKDARM_VOM_ENDDARM =
  'M26 196 L28 132 C36 96 100 104 100 52 L100 -100 Q100 -122 78 -122 L-78 -122 Q-100 -122 -100 -100 L-100 92';

/** Dünndarm in Schlingen, mündet links unten in den Dickdarm (Ende des Dünndarms). */
export const DUENNDARM =
  'M10 -84 C62 -84 62 -52 10 -52 C-46 -52 -46 -22 10 -22 C62 -22 62 8 10 8 C-46 8 -46 38 10 38 C56 38 56 70 0 70 L-92 70';

/** Dickdarm und Dünndarm als Röhren. */
export function Darm() {
  return (
    <g>
      <path d={DUENNDARM} {...KONTUR} strokeWidth="26" />
      <path d={DUENNDARM} {...KONTUR} stroke={F.petrolHell} strokeWidth="19" />
      <path d={DICKDARM} {...KONTUR} strokeWidth="40" />
      <path d={DICKDARM} {...KONTUR} stroke={F.petrol} strokeWidth="32" />
    </g>
  );
}

/** Zigarette mit Rauch, um (0, 0), etwa ±90 breit. */
export function Zigarette() {
  return (
    <g>
      <rect x="-90" y="-4" width="150" height="26" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <rect x="30" y="-4" width="30" height="26" rx="3" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      <rect x="-90" y="-4" width="14" height="26" rx="3" fill={F.kupfer} />
      <path d="M-84 -12 C-100 -30 -70 -40 -86 -60 M-64 -16 C-80 -34 -50 -46 -66 -66" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Tablettenstreifen (Blister), um (0, 0), etwa ±80 breit. */
export function Blister() {
  return (
    <g>
      <rect x="-80" y="-50" width="160" height="100" rx="12" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {[-48, -16, 16, 48].map((x) =>
        [-20, 20].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill={F.creme} stroke={F.linie} strokeWidth="2.5" />),
      )}
    </g>
  );
}

/** Teller mit Besteck von oben, um (0, 0), etwa ±95 breit. */
export function Teller({ children }: { children?: ReactNode }) {
  return (
    <g>
      <circle cx="0" cy="0" r="62" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <circle cx="0" cy="0" r="44" fill="none" stroke={F.leise} strokeWidth="3" />
      {children}
      <path d="M-86 -44 L-86 50 M-94 -44 L-94 -14 Q-86 -4 -78 -14 L-78 -44" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <path d="M86 -44 Q100 -10 86 6 L86 50" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Getreideähre, um (0, 0), etwa −80 bis +80 hoch. */
export function Aehre({ farbe = F.kupferHell }: { farbe?: string }) {
  const koerner = [-56, -36, -16, 4, 24];
  return (
    <g>
      <path d="M0 -70 L0 82" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="0" cy="-74" rx="8" ry="14" fill={farbe} stroke={F.linie} strokeWidth="2.5" />
      {koerner.map((y) => (
        <g key={y}>
          <ellipse cx="-14" cy={y} rx="9" ry="15" transform={`rotate(-28 -14 ${y})`} fill={farbe} stroke={F.linie} strokeWidth="2.5" />
          <ellipse cx="14" cy={y} rx="9" ry="15" transform={`rotate(28 14 ${y})`} fill={farbe} stroke={F.linie} strokeWidth="2.5" />
        </g>
      ))}
    </g>
  );
}

/** Spiralförmiges Bakterium Helicobacter mit Geißeln, um (0, 0), etwa ±40 breit. */
export function Helicobacter() {
  return (
    <g>
      <path d="M-34 0 C-24 -18 -12 18 0 0 C12 -18 24 18 34 0" fill="none" stroke={F.linie} strokeWidth="16" strokeLinecap="round" />
      <path d="M-34 0 C-24 -18 -12 18 0 0 C12 -18 24 18 34 0" fill="none" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
      <path d="M38 0 Q48 -10 58 -2 M38 2 Q48 12 58 6" fill="none" stroke={F.kupferHell} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/**
 * Reihe von Dünndarmzotten auf der Schleimhaut, Unterkante bei y = 0, von x = −w/2 bis +w/2.
 * `hoehe` ist die Höhe der Zotten (flach bei Zöliakie).
 */
export function Zotten({ breite, hoehe, farbe = F.petrol, anzahl = 7 }: { breite: number; hoehe: number; farbe?: string; anzahl?: number }) {
  const b = breite / anzahl;
  const halb = breite / 2;
  let d = `M${-halb} 0`;
  for (let i = 0; i < anzahl; i++) {
    const x = -halb + i * b;
    const r = b * 0.32;
    d += ` L${x + b * 0.16} 0 L${x + b * 0.16} ${-hoehe + r} A${r} ${r} 0 0 1 ${x + b * 0.84} ${-hoehe + r} L${x + b * 0.84} 0`;
  }
  d += ` L${halb} 0`;
  return (
    <g>
      <rect x={-halb} y="0" width={breite} height="34" fill={farbe} />
      <path d={`${d} Z`} fill={farbe} />
      <path d={d} {...KONTUR} strokeWidth="3" />
      <path d={`M${-halb} 34 L${halb} 34`} {...KONTUR} strokeWidth="3" />
    </g>
  );
}

/** Schere, um (0, 0), etwa ±50 breit. */
export function Schere() {
  return (
    <g>
      <path d="M-30 18 L44 -34 M-30 -18 L44 34" stroke={F.linie} strokeWidth="7" strokeLinecap="round" />
      <circle cx="-40" cy="-24" r="13" fill="none" stroke={F.linie} strokeWidth="6" />
      <circle cx="-40" cy="24" r="13" fill="none" stroke={F.linie} strokeWidth="6" />
      <circle cx="0" cy="0" r="4" fill={F.petrolDunkel} />
    </g>
  );
}

/** Glas Milch, um (0, 0), etwa ±40 breit und ±60 hoch. */
export function Milchglas({ voll = 1 }: { voll?: number }) {
  const oben = 54 - 100 * voll;
  return (
    <g>
      <path d={`M${-36 + (54 - oben) * 0.07} ${oben} L${36 - (54 - oben) * 0.07} ${oben} L30 54 L-30 54 Z`} fill={F.creme} />
      <path d="M-40 -56 L40 -56 L32 60 L-32 60 Z" {...KONTUR} />
    </g>
  );
}

/** Milchzucker als zwei verbundene Bausteine, um (0, 0); `getrennt` zeigt die gespaltenen Teile. */
export function Milchzucker({ getrennt = false }: { getrennt?: boolean }) {
  const a = getrennt ? -26 : -16;
  const b = getrennt ? 26 : 16;
  return (
    <g>
      {!getrennt && <path d="M-16 0 L16 0" stroke={F.linie} strokeWidth="4" />}
      <path d={`M${a - 14} -8 L${a} -16 L${a + 14} -8 L${a + 14} 8 L${a} 16 L${a - 14} 8 Z`} fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <path d={`M${b - 14} -8 L${b} -16 L${b + 14} -8 L${b + 14} 8 L${b} 16 L${b - 14} 8 Z`} fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/**
 * Nummerierte Schritte untereinander (vier Stück füllen die Fläche). Ein Schritt mit `warnung`
 * ist in Kupfer hervorgehoben. Jeder Schritt blendet nacheinander ein.
 */
export function Schrittliste({ schritte }: { schritte: { titel: string; zeile: string; warnung?: boolean }[] }) {
  return (
    <g>
      {schritte.map((s, i) => {
        const y = 50 + i * 160;
        return (
          <Folge key={s.titel} ab={0.4 + i * 1.0}>
            {i > 0 && <Pfeil d={`M114 ${y - 44} L114 ${y - 8}`} farbe={F.leise} breite={4} />}
            <rect
              x="50"
              y={y}
              width="620"
              height="110"
              rx="22"
              fill={F.petrolDunkel}
              stroke={s.warnung ? F.kupfer : F.leise}
              strokeWidth={s.warnung ? 4 : 2}
            />
            <circle cx="114" cy={y + 55} r="28" fill={s.warnung ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="3" />
            <text x="114" y={y + 64} textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
            <Etikett x={166} y={y + 48} farbe={s.warnung ? F.kupferHell : F.linie}>
              {s.titel}
            </Etikett>
            <Unterzeile x={166} y={y + 84}>
              {s.zeile}
            </Unterzeile>
          </Folge>
        );
      })}
    </g>
  );
}
