import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Seife } from './kacheln-teile';

/** Häufige Ursachen einer Eichelentzündung; der Hefepilz als häufigste ist hervorgehoben. */
export default function BalanitisUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben der Hefepilz als häufigste Ursache; Seife und Duschgel reizen die Haut; bei Diabetes kommt Zucker in den Urin; eine enge Vorhaut staut Feuchtigkeit">
      {/* Hefepilz: sprossende Zellen */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Hefepilz" unterzeile="am häufigsten">
        {[
          [-40, 0, 30, 22, -20],
          [14, -26, 24, 18, 30],
          [42, 20, 22, 16, -10],
          [-6, 40, 18, 13, 10],
          [-62, -38, 14, 10, 40],
        ].map(([x, y, rx, ry, w]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${w} ${x} ${y})`} fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        ))}
      </Kachel>

      {/* Seife und Duschgel */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Seife, Duschgel" unterzeile="reizen die Haut">
        <Seife />
      </Kachel>

      {/* Diabetes: Blutstropfen mit Zuckerwürfel */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Diabetes" unterzeile="Zucker im Urin">
        <path d="M-30 -66 C-30 -66 -74 -10 -74 18 A44 44 0 0 0 14 18 C14 -10 -30 -66 -30 -66 Z" {...KONTUR} fill={F.kupfer} />
        <g transform="translate(46 20) rotate(12)">
          <rect x="-28" y="-28" width="56" height="56" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <path d="M-28 -10 L28 -10 M-10 -28 L-10 28" stroke={F.leise} strokeWidth="2" />
        </g>
      </Kachel>

      {/* enge Vorhaut: Ring, der von außen eingeengt wird, innen Tropfen */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="enge Vorhaut" unterzeile="Feuchtigkeit staut sich">
        <circle cx="0" cy="0" r="46" fill={F.petrol} stroke={F.linie} strokeWidth="5" />
        <circle cx="0" cy="0" r="22" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
        {[
          [-6, -6],
          [8, 4],
          [-4, 10],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={F.leise} />
        ))}
        <path d="M-92 0 L-60 0 M92 0 L60 0 M0 -78 L0 -56" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
        <path d="M-70 -10 L-58 0 L-70 10 M70 -10 L58 0 L70 10 M-10 -66 L0 -54 L10 -66" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>
    </Zeichnung>
  );
}
