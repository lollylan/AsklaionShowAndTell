import { F, KONTUR } from './bausteine';

// Gemeinsame Formen für die Zeichnungen aus daten/hand-herz.ts (schnellender Finger,
// Dupuytren, Schleimbeutelentzündung, Herzstolpern).
// Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/** Thermometer um (0, 0), Quecksilber in Kupfer: Zeichen für Fieber. */
export function Thermometer() {
  return (
    <g>
      <rect x="-14" y="-76" width="28" height="104" rx="14" {...KONTUR} fill={F.petrolDunkel} />
      <circle cx="0" cy="40" r="24" {...KONTUR} fill={F.kupfer} />
      <rect x="-6" y="-50" width="12" height="80" rx="6" fill={F.kupfer} />
      <path d="M22 -50 H34 M22 -28 H34 M22 -6 H34" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/**
 * Ein Körperteil als dicker Strich mit heller Kontur (Arm, Bein, Finger): zuerst die Kontur
 * etwas breiter, darüber die Füllung.
 */
export function Glied({ d, breite, farbe = F.petrolHell }: { d: string; breite: number; farbe?: string }) {
  return (
    <g>
      <path d={d} fill="none" stroke={F.linie} strokeWidth={breite + 8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={farbe} strokeWidth={breite} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Spritze waagerecht um (0, 0), Nadel nach rechts. */
export function Spritze({ inhalt = F.kupferHell }: { inhalt?: string }) {
  return (
    <g>
      <line x1="-96" y1="0" x2="-66" y2="0" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <line x1="-96" y1="-18" x2="-96" y2="18" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <rect x="-62" y="-18" width="96" height="36" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <rect x="-20" y="-12" width="50" height="24" rx="3" fill={inhalt} />
      <line x1="34" y1="0" x2="96" y2="0" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}
