import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Seife, Verboten } from './kacheln-teile';

/** Richtige Pflege bei Eichelentzündung; der Verzicht auf Seife ist hervorgehoben. */
export default function BalanitisSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: einmal täglich mit lauwarmem Wasser waschen; hervorgehoben: keine Seife, kein Duschgel, kein Spray; sanft trocken tupfen, nicht reiben; locker sitzende Unterwäsche aus Baumwolle">
      {/* lauwarmes Wasser: Wasserhahn mit Tropfen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="lauwarmes Wasser" unterzeile="einmal täglich">
        <path d="M-80 -50 L10 -50 Q34 -50 34 -26 L34 -10 L4 -10 L4 -22 L-80 -22 Z" {...KONTUR} fill={F.petrol} />
        <rect x="-36" y="-70" width="20" height="20" rx="3" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        {[
          [19, 14],
          [19, 44],
          [19, 74],
        ].map(([x, y]) => (
          <path key={y} d={`M${x} ${y - 12} C${x} ${y - 12} ${x - 9} ${y} ${x - 9} ${y + 4} A9 9 0 0 0 ${x + 9} ${y + 4} C${x + 9} ${y} ${x} ${y - 12} ${x} ${y - 12} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
        ))}
      </Kachel>

      {/* keine Seife */}
      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="keine Seife" unterzeile="kein Duschgel, kein Spray">
        <Seife />
        <Verboten />
      </Kachel>

      {/* trocken tupfen: gefaltetes Handtuch */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="trocken tupfen" unterzeile="sanft, nicht reiben">
        <path d="M-80 -30 L60 -30 Q80 -30 80 -10 L80 50 L-80 50 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-80 -30 Q-96 -30 -96 -10 L-96 30 Q-96 50 -80 50" {...KONTUR} fill={F.petrol} />
        <path d="M-80 14 L80 14 M-80 26 L80 26" stroke={F.linie} strokeWidth="3" opacity="0.7" />
        <path d="M-40 -72 L-40 -44 M0 -78 L0 -44 M40 -72 L40 -44" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      {/* Baumwolle: locker sitzende Unterhose */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Baumwolle" unterzeile="locker sitzend">
        <path d="M-80 -44 L80 -44 L84 -14 Q52 -6 36 26 L22 56 L-22 56 L-36 26 Q-52 -6 -84 -14 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-80 -32 L80 -32" stroke={F.linie} strokeWidth="3" />
        <path d="M-44 -70 Q-34 -84 -24 -70 Q-14 -56 -4 -70 M14 -70 Q24 -84 34 -70 Q44 -56 54 -70" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
