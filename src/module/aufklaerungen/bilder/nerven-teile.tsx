import type { ReactNode } from 'react';
import { F, KONTUR } from './bausteine';

// Gemeinsame Formen für die Zeichnungen aus daten/nerven.ts (Gesichtslähmung, Parkinson,
// Epilepsie, Raynaud). Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/**
 * Gesicht von vorn, Mittelpunkt (0, 0), 334 breit (mit Ohren) und 430 hoch. Die gelähmte Seite
 * ist immer die rechte Bildhälfte (die linke Gesichtshälfte der Person). `children` liegen obenauf.
 */
export function Gesicht({
  stirn = false,
  auge = false,
  mund = false,
  children,
}: {
  /** Stirn der rechten Bildhälfte gelähmt: keine Falten, Braue tiefer. */
  stirn?: boolean;
  /** Auge der rechten Bildhälfte schließt nicht, Unterlid hängt. */
  auge?: boolean;
  /** Mundwinkel der rechten Bildhälfte hängt. */
  mund?: boolean;
  children?: ReactNode;
}) {
  return (
    <g>
      <ellipse cx="-167" cy="10" rx="18" ry="40" {...KONTUR} fill={F.petrol} />
      <ellipse cx="167" cy="10" rx="18" ry="40" {...KONTUR} fill={F.petrol} />
      <ellipse cx="0" cy="0" rx="165" ry="215" {...KONTUR} fill={F.petrol} />

      {/* Stirnfalten */}
      <path d="M-110 -165 Q-70 -175 -30 -165 M-105 -142 Q-68 -151 -32 -142" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      {!stirn && (
        <path d="M30 -165 Q70 -175 110 -165 M32 -142 Q68 -151 105 -142" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      )}

      {/* Brauen */}
      <path d="M-105 -104 Q-65 -122 -30 -110" {...KONTUR} strokeWidth="6" />
      <path d={stirn ? 'M30 -96 Q65 -104 105 -90' : 'M30 -110 Q65 -122 105 -104'} {...KONTUR} strokeWidth="6" />

      {/* Augen */}
      <path d="M-100 -65 Q-65 -86 -30 -65 Q-65 -50 -100 -65 Z" {...KONTUR} strokeWidth="3" fill={F.creme} />
      <circle cx="-65" cy="-66" r="9" fill={F.tief} />
      {auge ? (
        <g>
          <ellipse cx="65" cy="-60" rx="36" ry="22" {...KONTUR} strokeWidth="3" fill={F.creme} />
          <circle cx="65" cy="-64" r="9" fill={F.tief} />
          <path d="M28 -48 Q65 -18 102 -48" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M30 -65 Q65 -86 100 -65 Q65 -50 30 -65 Z" {...KONTUR} strokeWidth="3" fill={F.creme} />
          <circle cx="65" cy="-66" r="9" fill={F.tief} />
        </g>
      )}

      {/* Nase */}
      <path d="M0 -60 L-14 22 Q0 32 16 24" {...KONTUR} strokeWidth="3" />

      {/* Mund */}
      <path d="M-72 86 Q-38 98 0 94" {...KONTUR} />
      <path d={mund ? 'M0 94 Q46 96 80 126' : 'M0 94 Q38 98 72 86'} {...KONTUR} stroke={mund ? F.kupferHell : F.linie} />

      {children}
    </g>
  );
}

/**
 * Gehirn von der Seite, Stirn links. Mittelpunkt etwa (0, 0), 345 breit und 305 hoch
 * (Großhirn −130 bis 80, Hirnstamm bis 175).
 */
export function Gehirn({ children }: { children?: ReactNode }) {
  return (
    <g>
      <path d="M-5 60 Q-10 130 10 175 L45 175 Q35 130 42 60 Z" {...KONTUR} fill={F.petrolDunkel} />
      <ellipse cx="110" cy="92" rx="56" ry="34" {...KONTUR} fill={F.petrolDunkel} />
      <path d="M110 70 Q90 92 112 114 M140 76 Q124 94 142 112" fill="none" stroke={F.leise} strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M-170 30 C-185 -60 -120 -130 -10 -130 C110 -130 180 -70 175 10 C172 60 140 78 100 78 Q40 72 0 82 Q-70 96 -130 80 C-160 72 -168 60 -170 30 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      <path
        d="M-130 -40 Q-95 -62 -70 -24 M-30 -112 Q-10 -66 -42 -28 M42 -104 Q62 -54 30 -6 M110 -70 Q92 -20 136 14 M-120 36 Q-60 12 0 44"
        fill="none"
        stroke={F.leise}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {children}
    </g>
  );
}

/**
 * Hand von vorn, Handfläche zum Betrachter, Mittelpunkt der Handfläche bei (0, 60).
 * Reicht etwa von x −104 bis 60 und y −112 bis 120. `spitzen` färbt die vier Finger bis zum
 * Mittelglied ein (Raynaud-Anfall); `wunde` setzt eine offene Stelle an die Mittelfingerkuppe.
 */
export function Hand({ spitzen, wunde = false }: { spitzen?: string; wunde?: boolean }) {
  const finger: [number, number][] = [
    [-60, -86],
    [-29, -110],
    [2, -100],
    [33, -74],
  ];
  return (
    <g>
      <path d="M-56 66 Q-92 44 -100 8 Q-104 -8 -90 -10 Q-78 -10 -72 6 L-56 30" {...KONTUR} fill={F.petrol} />
      {finger.map(([x, y]) => (
        <rect key={x} x={x} y={y} width="27" height={30 - y} rx="13" {...KONTUR} fill={F.petrol} />
      ))}
      {spitzen &&
        finger.map(([x, y]) => (
          <rect key={`s${x}`} x={x} y={y} width="27" height={-30 - y} rx="13" {...KONTUR} strokeWidth="3" fill={spitzen} />
        ))}
      <rect x="-62" y="0" width="124" height="120" rx="26" {...KONTUR} fill={F.petrol} />
      {wunde && <circle cx="-15" cy="-94" r="11" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />}
    </g>
  );
}

/** Blitz um (0, 0), etwa 40 breit und 70 hoch. */
export function Blitz({ farbe = F.kupferHell }: { farbe?: string }) {
  return <path d="M6 -36 L-16 4 L0 4 L-8 36 L18 -6 L2 -6 Z" fill={farbe} stroke={F.linie} strokeWidth="2" strokeLinejoin="round" />;
}

/** Tablette (Kapsel) um (0, 0), etwa 80 breit. */
export function Kapsel({ drehung = -30 }: { drehung?: number }) {
  return (
    <g transform={`rotate(${drehung})`}>
      <rect x="-40" y="-17" width="80" height="34" rx="17" {...KONTUR} fill={F.creme} />
      <path d="M0 -17 L0 17" {...KONTUR} />
      <path d="M0 -15 L23 -15 Q38 -15 38 0 Q38 15 23 15 L0 15 Z" fill={F.kupferHell} />
    </g>
  );
}
