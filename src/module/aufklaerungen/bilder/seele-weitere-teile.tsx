import type { ReactNode } from 'react';
import { F, KONTUR, Pfeil } from './bausteine';

// Gemeinsame Formen für die Zeichnungen aus daten/seele-weitere.ts (Long COVID, Essstörungen,
// PTBS, Insektengiftallergie). Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/** Mitte der Kreise und Textanfang eines senkrechten Wegs in Stationen (wie autismus-weg). */
export const WEG_KX = 110;
export const WEG_TX = 196;

/** Eine Station: Kreis mit Zeichen um (0, 0). `wichtig` hebt sie mit Kupferrand hervor. */
export function Station({ y, wichtig = false, children }: { y: number; wichtig?: boolean; children: ReactNode }) {
  return (
    <g>
      <circle
        cx={WEG_KX}
        cy={y}
        r="64"
        {...KONTUR}
        stroke={wichtig ? F.kupfer : F.linie}
        strokeWidth={wichtig ? 6 : 4}
        fill={F.petrolDunkel}
      />
      <g transform={`translate(${WEG_KX} ${y})`}>{children}</g>
    </g>
  );
}

/** Pfeil von einer Station zur nächsten. */
export function WegPfeil({ von, bis }: { von: number; bis: number }) {
  return <Pfeil d={`M${WEG_KX} ${von + 80} L${WEG_KX} ${bis - 84}`} farbe={F.leise} />;
}

/** Kleines Haus mit Kreuz: die Hausarztpraxis, um (0, 0). */
export function Praxis() {
  return (
    <g>
      <path d="M-32 -2 L0 -30 L32 -2 L32 30 L-32 30 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
      <path d="M0 -2 L0 22 M-12 10 L12 10" fill="none" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/**
 * Körper von vorn, Mitte bei x = 360, Kopf oben bei y = 55, Füße bei y = 690. Arme und Beine
 * sind breite Striche mit hellem Rand; der Rumpf liegt darüber.
 */
export function KoerperVorn({ farbe = F.petrol }: { farbe?: string }) {
  const glied = (x1: number, y1: number, x2: number, y2: number, b: number) => (
    <g key={`${x1}-${y1}`}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={F.linie} strokeWidth={b + 8} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={farbe} strokeWidth={b} strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {glied(292, 200, 252, 420, 34)}
      {glied(428, 200, 468, 420, 34)}
      {glied(328, 420, 318, 668, 50)}
      {glied(392, 420, 402, 668, 50)}
      <rect x="344" y="140" width="32" height="44" fill={farbe} stroke={F.linie} strokeWidth="4" />
      <path d="M286 186 Q360 172 434 186 L442 300 Q440 380 432 440 L288 440 Q280 380 278 300 Z" {...KONTUR} fill={farbe} />
      <circle cx="360" cy="104" r="50" fill={farbe} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Wespe um (0, 0), etwa 70 breit; Blick nach rechts. */
export function Wespe() {
  return (
    <g>
      <ellipse cx="-6" cy="-18" rx="18" ry="10" fill={F.leise} opacity="0.7" transform="rotate(-25 -6 -18)" />
      <ellipse cx="8" cy="-20" rx="16" ry="9" fill={F.leise} opacity="0.7" transform="rotate(20 8 -20)" />
      <ellipse cx="-12" cy="0" rx="22" ry="12" fill={F.kupferHell} stroke={F.tief} strokeWidth="3" />
      <path d="M-20 -11 L-20 11 M-8 -12 L-8 12" stroke={F.tief} strokeWidth="5" />
      <path d="M-34 0 L-42 0" stroke={F.tief} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="16" cy="0" rx="9" ry="8" fill={F.kupferHell} stroke={F.tief} strokeWidth="3" />
      <circle cx="30" cy="0" r="8" fill={F.tief} />
    </g>
  );
}

/** Adrenalin-Autoinjektor waagerecht um (0, 0), Spitze nach rechts, etwa 160 lang. */
export function Autoinjektor({ kappe = true }: { kappe?: boolean }) {
  return (
    <g>
      <rect x="-80" y="-15" width="140" height="30" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <rect x="-40" y="-9" width="50" height="18" rx="4" fill={F.creme} />
      <rect x="56" y="-13" width="24" height="26" rx="8" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      {kappe && <rect x="-96" y="-12" width="20" height="24" rx="6" fill={F.leise} stroke={F.linie} strokeWidth="3" />}
    </g>
  );
}
