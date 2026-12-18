import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Was einen Scheidenpilz begünstigt; der Hefepilz selbst ist hervorgehoben. */
export default function ScheidenpilzUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben der Hefepilz Candida, der sich stark vermehrt; Antibiotika stören die Scheidenflora; bei Diabetes viel Zucker; Hormone in der Schwangerschaft oder durch die Pille">
      {/* Hefepilz: sprossende Zellen */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Hefepilz" unterzeile="vermehrt sich stark">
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

      {/* Antibiotika: Kapsel */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Antibiotika" unterzeile="stören die Scheidenflora">
        <g transform="rotate(-35)">
          <path d="M0 -26 L-44 -26 A26 26 0 0 0 -44 26 L0 26 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <path d="M0 -26 L44 -26 A26 26 0 0 1 44 26 L0 26 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        </g>
      </Kachel>

      {/* Diabetes: Blutstropfen mit Zuckerwürfel */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Diabetes" unterzeile="viel Zucker">
        <path d="M-30 -66 C-30 -66 -74 -10 -74 18 A44 44 0 0 0 14 18 C14 -10 -30 -66 -30 -66 Z" {...KONTUR} fill={F.kupfer} />
        <g transform="translate(46 20) rotate(12)">
          <rect x="-28" y="-28" width="56" height="56" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <path d="M-28 -10 L28 -10 M-10 -28 L-10 28" stroke={F.leise} strokeWidth="2" />
        </g>
      </Kachel>

      {/* Hormone: Pillenpackung */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Hormone" unterzeile="Schwangerschaft, Pille">
        <rect x="-80" y="-56" width="160" height="112" rx="14" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={-54 + (i % 4) * 36} cy={-30 + Math.floor(i / 4) * 30} r="10" fill={i < 5 ? F.petrolDunkel : F.creme} stroke={F.linie} strokeWidth="2" />
        ))}
      </Kachel>
    </Zeichnung>
  );
}
