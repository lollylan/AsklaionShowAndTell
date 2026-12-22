import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vier weitere Ursachen für Hodenschmerz; der eingeklemmte Leistenbruch ist hervorgehoben. */
export default function HodenschmerzUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln mit weiteren Ursachen für Hodenschmerz: ein verdrehtes Anhängsel am Hoden bei Jungen, hervorgehoben der eingeklemmte Leistenbruch als Notfall, ein Stein im Harnleiter, dessen Schmerz ausstrahlt, und ein Tritt oder Schlag">
      {/* Anhängsel: Hoden mit kleinem Kupferpunkt oben */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Anhängsel verdreht" unterzeile="bei Jungen, harmlos">
        <ellipse cx="0" cy="6" rx="48" ry="62" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <circle cx="26" cy="-56" r="14" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </Kachel>

      {/* Leistenbruch: Bauchwand mit Vorwölbung */}
      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="Leistenbruch" unterzeile="eingeklemmt: Notfall">
        <path d="M-80 -60 L-20 -10" {...KONTUR} strokeWidth={8} />
        <path d="M10 14 L74 66" {...KONTUR} strokeWidth={8} />
        <path d="M-20 -10 C10 -52 62 -30 44 4 C34 22 22 22 10 14" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      </Kachel>

      {/* Harnleiterstein: Röhre mit Stein, Schmerz zieht nach unten */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Harnleiterstein" unterzeile="Schmerz strahlt aus">
        <path d="M-50 -74 C-56 -30 -20 -10 -26 56" fill="none" stroke={F.linie} strokeWidth="26" strokeLinecap="round" />
        <path d="M-50 -74 C-56 -30 -20 -10 -26 56" fill="none" stroke={F.petrol} strokeWidth="18" strokeLinecap="round" />
        <path d="M-44 -22 L-34 -32 L-22 -26 L-22 -12 L-36 -8 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Pfeil d="M24 -50 C52 -20 52 20 30 54" farbe={F.kupferHell} />
      </Kachel>

      {/* Tritt oder Schlag: Aufprallstern */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Tritt oder Schlag" unterzeile="schwillt es an: zum Arzt">
        <path
          d="M0 -66 L16 -22 L58 -44 L34 -4 L76 8 L34 22 L50 62 L10 38 L-8 72 L-18 34 L-60 54 L-38 14 L-78 -2 L-36 -14 L-50 -52 L-12 -28 Z"
          fill={F.kupferHell}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </Kachel>
    </Zeichnung>
  );
}
