import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

const HERZ =
  'M0 -14 C-6 -30 -34 -30 -34 -6 C-34 14 -12 26 0 40 C12 26 34 14 34 -6 C34 -30 6 -30 0 -14 Z';

/** Die drei Warnzeichen bei Belastung und die regelmäßige Kontrolle. */
export default function AortenstenoseZeichen() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben drei Warnzeichen bei Belastung – Luftnot, Brustenge mit Druck auf der Brust, Schwindel oder kurze Ohnmacht; dazu regelmäßige Kontrollen mit dem Herzultraschall">
      {/* Luftnot: Lunge, daneben schnelle Atemzüge */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Luftnot" unterzeile="bei Belastung">
        <path d="M0 -76 L0 -28 M0 -28 L-18 -10 M0 -28 L18 -10" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <path d="M-14 -36 C-44 -46 -72 -10 -72 30 C-72 60 -46 70 -18 58 C-8 36 -8 0 -14 -36 Z" {...KONTUR} fill={F.petrol} />
        <path d="M14 -36 C44 -46 72 -10 72 30 C72 60 46 70 18 58 C8 36 8 0 14 -36 Z" {...KONTUR} fill={F.petrol} />
        <path d="M46 -72 Q58 -80 70 -72 Q82 -64 94 -72 M50 -52 Q62 -60 74 -52 Q86 -44 98 -52" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" transform="translate(-14 0)" />
      </Kachel>

      {/* Brustenge: Brustkorb, von beiden Seiten zusammengedrückt */}
      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="Brustenge" unterzeile="Druck auf der Brust">
        <path d="M-62 -70 Q0 -86 62 -70 L58 64 L-58 64 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-40 -40 Q0 -28 40 -40 M-42 -14 Q0 -2 42 -14 M-42 12 Q0 24 42 12" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <rect x="-58" y="-6" width="116" height="16" fill={F.kupfer} opacity="0.85" />
        <Pfeil d="M-84 2 L-66 2" farbe={F.kupferHell} breite={6} />
        <Pfeil d="M84 2 L66 2" farbe={F.kupferHell} breite={6} />
      </Kachel>

      {/* Schwindel: Kopf, darüber kreisen Sterne */}
      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Schwindel" unterzeile="oder kurz ohnmächtig">
        <circle cx="0" cy="20" r="46" {...KONTUR} fill={F.petrol} />
        <ellipse cx="0" cy="-48" rx="66" ry="16" fill="none" stroke={F.kupferHell} strokeWidth="3" strokeDasharray="8 8" />
        {[
          [-52, -40],
          [8, -64],
          [54, -44],
        ].map(([x, y]) => (
          <path key={x} d={`M${x} ${y - 10} L${x + 3} ${y - 3} L${x + 10} ${y} L${x + 3} ${y + 3} L${x} ${y + 10} L${x - 3} ${y + 3} L${x - 10} ${y} L${x - 3} ${y - 3} Z`} fill={F.kupfer} />
        ))}
      </Kachel>

      {/* Kontrolle: Schallkopf am Herzen */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Kontrollen" unterzeile="mit Herzultraschall">
        <path d={HERZ} transform="translate(-22 18) scale(1.6)" {...KONTUR} fill={F.petrol} />
        <g transform="translate(50 -46) rotate(35)">
          <rect x="-14" y="-44" width="28" height="56" rx="8" fill={F.leise} stroke={F.linie} strokeWidth="3" />
          <rect x="-20" y="10" width="40" height="18" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
