import { F, KONTUR } from './bausteine';

// Gemeinsame Zeichen für Vorhautverengung, Hodenschmerz und Testosteronmangel (daten/mann.ts).
// Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/**
 * Penisspitze im Längsprofil (Blick von der Seite), Spitze rechts. Ursprung links in der Mitte
 * des Schafts; etwa 540 breit und ±90 hoch.
 *   frei     Vorhaut zurückgestreift, Eichel liegt frei
 *   eng      Vorhaut über der Eichel, vorn ein enger Ring
 *   klemmt   Vorhaut als geschwollener Kragen hinter der Eichel, Schnürring (Paraphimose)
 */
export function Glied({ art }: { art: 'frei' | 'eng' | 'klemmt' }) {
  const klemmt = art === 'klemmt';
  return (
    <g>
      <rect x="0" y="-52" width="330" height="104" fill={F.petrol} />
      <path d="M0 -52 L300 -52 M0 52 L300 52" {...KONTUR} />
      <path
        d="M330 -58 C450 -68 506 -44 506 0 C506 44 450 68 330 58 Z"
        fill={klemmt ? F.kupfer : F.petrolHell}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M506 0 L490 0" {...KONTUR} />
      {art === 'frei' && (
        <g>
          <path d="M262 -52 L306 -68 Q330 -60 326 0 Q330 60 306 68 L262 52 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
          <path d="M288 -44 Q296 0 288 44" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {art === 'eng' && (
        <g>
          <path
            d="M270 -52 L340 -66 C440 -78 506 -52 530 -14 L530 14 C506 52 440 78 340 66 L270 52 Z"
            fill={F.petrol}
            stroke={F.linie}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <ellipse cx="530" cy="0" rx="8" ry="16" fill={F.tief} stroke={F.kupfer} strokeWidth="7" />
        </g>
      )}
      {klemmt && (
        <g>
          <path
            d="M252 -52 Q262 -94 300 -90 Q336 -82 332 0 Q336 82 300 90 Q262 94 252 52 Z"
            fill={F.kupferHell}
            stroke={F.linie}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M250 -58 L250 58" stroke={F.kupfer} strokeWidth="11" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/** Tube (Salbe, Gel), schräg, um (0, 0). */
export function Tube({ farbe = F.petrolHell }: { farbe?: string }) {
  return (
    <g transform="rotate(-25)">
      <path d="M-66 -30 L30 -22 L30 22 L-66 30 Z" fill={farbe} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M-66 -34 L-66 34" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
      <path d="M30 -22 L46 -10 L46 10 L30 22" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <rect x="46" y="-9" width="20" height="18" rx="3" fill={F.linie} />
    </g>
  );
}

/** Tropfen um (0, 0), etwa 60 breit und 90 hoch. */
export function Tropfen({ farbe = F.kupfer }: { farbe?: string }) {
  return <path d="M0 -50 C0 -50 -32 -4 -32 16 A32 32 0 0 0 32 16 C32 -4 0 -50 0 -50 Z" fill={farbe} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />;
}

/** Blutröhrchen, stehend, um (0, 0), etwa 36 breit und 110 hoch. */
export function Roehrchen() {
  return (
    <g>
      <path d="M-15 -40 L-15 38 A15 15 0 0 0 15 38 L15 -40 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M-13 -4 L-13 38 A13 13 0 0 0 13 38 L13 -4 Z" fill={F.kupfer} />
      <rect x="-20" y="-56" width="40" height="18" rx="5" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Hoden am geraden Samenstrang, hängend; Aufhängung bei (0, 0), Hodenmitte bei (0, 290). */
export function HodenNormal() {
  return (
    <g>
      <path d="M0 0 L0 210" stroke={F.linie} strokeWidth="14" strokeLinecap="round" />
      <path d="M0 0 L0 210" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="0" cy="290" rx="62" ry="80" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}
