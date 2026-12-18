import type { ReactNode } from 'react';
import { F } from './bausteine';

// Gemeinsame Formen für die Augenthemen (grauer und grüner Star, Makuladegeneration,
// trockenes Auge). Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/** Halbmesser des Augapfels im Schnittbild (vor dem Skalieren). */
export const R_AUGE = 150;

/** Mitte der Linse im Schnittbild. */
export const LINSE: [number, number] = [-104, 0];

/** Netzhautmitte (Makula) im Schnittbild: dort trifft das Licht scharf auf. */
export const MAKULA: [number, number] = [141, 0];

/** Austritt des Sehnervs hinten am Auge (etwas unterhalb der Makula). */
export const SEHNERV: [number, number] = [146, 36];

/** Hornhaut vorn: wölbt sich nach links vor. */
export const HORNHAUT = 'M-130 -75 C-176 -55 -176 55 -130 75';

/** Kammerwinkel oben und unten: hier fließt das Kammerwasser ab. */
export const KAMMERWINKEL: [number, number][] = [
  [-132, -72],
  [-132, 72],
];

/**
 * Auge im Längsschnitt von der Seite, Mitte (0, 0), Halbmesser 150; das Licht kommt von links.
 * `trueb`: Linse getrübt (grauer Star). `sehnerv`: Sehnerv in Kupfer (geschädigt).
 * `makula`: Netzhautmitte hervorgehoben. `children` liegen über dem Auge (Strahlen, Pfeile).
 */
export function AugeSchnitt({
  trueb = false,
  sehnerv = false,
  makula = false,
  children,
}: {
  trueb?: boolean;
  sehnerv?: boolean;
  makula?: boolean;
  children?: ReactNode;
}) {
  return (
    <g>
      {/* Sehnerv hinten, unter dem Augapfel gezeichnet */}
      <path
        d="M128 14 L250 22 L250 70 L128 58 Z"
        fill={sehnerv ? F.kupfer : F.petrol}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Augapfel mit Glaskörper */}
      <circle cx="0" cy="0" r={R_AUGE} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      {/* Netzhaut innen an der Rückwand */}
      <path d="M-80.9 -115.5 A141 141 0 1 1 -80.9 115.5" fill="none" stroke={F.petrolHell} strokeWidth="7" />
      {/* Sehnervkopf: kleine Grube in der Netzhaut */}
      <path
        d={sehnerv ? 'M139 20 Q122 36 139 52' : 'M140 24 Q132 36 140 48'}
        fill={F.petrolDunkel}
        stroke={sehnerv ? F.kupfer : F.petrolHell}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {makula && <ellipse cx={MAKULA[0]} cy={MAKULA[1]} rx="7" ry="15" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="3" />}
      {/* Vorderkammer hinter der Hornhaut */}
      <path d={`${HORNHAUT} Z`} fill={F.petrol} />
      <path d={HORNHAUT} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {/* Strahlenkörper (bildet das Kammerwasser) und Regenbogenhaut */}
      <ellipse cx="-112" cy="-84" rx="10" ry="14" fill={F.petrolHell} />
      <ellipse cx="-112" cy="84" rx="10" ry="14" fill={F.petrolHell} />
      <path d="M-124 -72 L-124 -24 M-124 24 L-124 72" stroke={F.petrolHell} strokeWidth="9" strokeLinecap="round" />
      {/* Linse */}
      <ellipse
        cx={LINSE[0]}
        cy={LINSE[1]}
        rx="21"
        ry="45"
        fill={trueb ? F.kupferHell : F.leise}
        opacity={trueb ? 1 : 0.6}
        stroke={F.linie}
        strokeWidth="3"
      />
      {children}
    </g>
  );
}

/**
 * Ein Blick durchs Auge: kleine Landschaft im Kreis (Haus, Baum, Uhr in der Mitte, Weg), Mitte
 * (0, 0), Halbmesser `r`. `unscharf` verwischt das Bild (Standardabweichung in px), `blass`
 * legt einen hellen Schleier darüber. `children` liegen im Kreis über dem Bild (Flecken, Schatten).
 * `id` muss je Zeichnung eindeutig sein.
 */
export function Szene({
  id,
  r = 150,
  unscharf = 0,
  children,
}: {
  id: string;
  r?: number;
  unscharf?: number;
  children?: ReactNode;
}) {
  const s = r / 150;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-kreis`}>
          <circle cx="0" cy="0" r={r} />
        </clipPath>
        {unscharf > 0 && (
          <filter id={`${id}-unscharf`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={unscharf} />
          </filter>
        )}
      </defs>
      <g clipPath={`url(#${id}-kreis)`}>
        <g filter={unscharf > 0 ? `url(#${id}-unscharf)` : undefined} transform={`scale(${s})`}>
          <rect x="-160" y="-160" width="320" height="320" fill={F.petrol} />
          <path d="M-160 50 L160 50 L160 160 L-160 160 Z" fill={F.petrolDunkel} />
          <path d="M-70 160 L-6 50 L6 50 L70 160 Z" fill={F.tief} opacity="0.7" />
          <circle cx="88" cy="-92" r="20" fill={F.creme} />
          {/* Haus */}
          <path d="M-128 -14 L-82 -58 L-36 -14 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <rect x="-120" y="-14" width="76" height="66" fill={F.creme} />
          <rect x="-108" y="0" width="18" height="18" fill={F.tief} />
          <rect x="-74" y="0" width="18" height="18" fill={F.tief} />
          <rect x="-92" y="28" width="16" height="24" fill={F.petrolDunkel} />
          {/* Baum */}
          <rect x="82" y="0" width="12" height="52" fill={F.leise} />
          <circle cx="88" cy="-14" r="32" fill={F.petrolHell} />
          {/* Uhr auf einem Mast in der Mitte */}
          <rect x="-3" y="0" width="6" height="52" fill={F.leise} />
          <circle cx="0" cy="-8" r="24" fill={F.creme} stroke={F.leise} strokeWidth="3" />
          <path d="M0 -8 L0 -24 M0 -8 L11 -2" stroke={F.tief} strokeWidth="4" strokeLinecap="round" />
        </g>
        {children}
      </g>
      <circle cx="0" cy="0" r={r} fill="none" stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Tropfflasche mit der Spitze nach unten, Spitze bei (0, 0); etwa 60 breit und 120 hoch. */
export function Tropfflasche() {
  return (
    <g>
      <path d="M-30 -120 L30 -120 L30 -44 Q30 -32 18 -28 L8 -12 L-8 -12 L-18 -28 Q-30 -32 -30 -44 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M-6 -12 L-3 0 L3 0 L6 -12" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      <rect x="-30" y="-96" width="60" height="30" fill={F.creme} opacity="0.85" />
    </g>
  );
}

/** Ein Tropfen, Spitze oben bei (x, y − h). */
export function Tropfen({ x, y, h = 26, farbe = F.petrolHell }: { x: number; y: number; h?: number; farbe?: string }) {
  const b = h * 0.45;
  return (
    <path
      d={`M${x} ${y - h} C${x} ${y - h} ${x - b} ${y - h * 0.25} ${x - b} ${y} A${b} ${b} 0 0 0 ${x + b} ${y} C${x + b} ${y - h * 0.25} ${x} ${y - h} ${x} ${y - h} Z`}
      fill={farbe}
      stroke={F.linie}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  );
}

/** Offenes Auge von vorn, Mitte (0, 0), etwa 200 breit. `rot`: gerötetes Weiß. */
export function AugeVorn({ rot = false, id }: { rot?: boolean; id: string }) {
  const spalte = 'M-100 0 C-60 -62 60 -62 100 0 C60 60 -60 60 -100 0 Z';
  return (
    <g>
      <defs>
        <clipPath id={`${id}-spalte`}>
          <path d={spalte} />
        </clipPath>
      </defs>
      <path d="M-98 -30 C-54 -88 54 -88 98 -30" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <path d={spalte} fill={rot ? F.kupferHell : F.creme} />
      <g clipPath={`url(#${id}-spalte)`}>
        <circle cx="0" cy="0" r="40" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <circle cx="0" cy="0" r="16" fill={F.tief} />
        <circle cx="-11" cy="-11" r="6" fill={F.creme} />
      </g>
      <path d={spalte} fill="none" stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}
