import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';

/** Pflege bei Scheidenpilz und Vaginose; der Verzicht auf Spülungen ist hervorgehoben. */
export default function ScheidenpilzSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: nur klares Wasser, keine Waschlotion; hervorgehoben: keine Scheidenspülungen und keine Intimsprays; locker sitzende Unterwäsche aus Baumwolle; nach der Toilette von vorn nach hinten wischen">
      {/* klares Wasser: Wasserhahn mit Tropfen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="klares Wasser" unterzeile="keine Waschlotion">
        <path d="M-80 -50 L10 -50 Q34 -50 34 -26 L34 -10 L4 -10 L4 -22 L-80 -22 Z" {...KONTUR} fill={F.petrol} />
        <rect x="-36" y="-70" width="20" height="20" rx="3" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        {[4, 30, 56].map((y) => (
          <path key={y} d={`M19 ${y - 12} C19 ${y - 12} 10 ${y} 10 ${y + 4} A9 9 0 0 0 28 ${y + 4} C28 ${y} 19 ${y - 12} 19 ${y - 12} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
        ))}
      </Kachel>

      {/* keine Spülungen: Sprühflasche, durchgestrichen */}
      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="keine Spülungen" unterzeile="keine Intimsprays">
        <rect x="-28" y="-20" width="56" height="74" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-14 -20 L-14 -38 L14 -38 L14 -20" {...KONTUR} />
        <path d="M-14 -38 L-14 -50 L30 -50 L30 -40 L14 -38" {...KONTUR} fill={F.petrol} />
        <path d="M40 -48 L58 -56 M40 -42 L60 -42 M40 -36 L58 -28" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Verboten />
      </Kachel>

      {/* Baumwolle: locker sitzende Unterhose */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Baumwolle" unterzeile="locker sitzend">
        <path d="M-80 -44 L80 -44 L84 -14 Q52 -6 36 26 L22 56 L-22 56 L-36 26 Q-52 -6 -84 -14 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-80 -32 L80 -32" stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* von vorn nach hinten: Papierrolle mit Pfeil */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="von vorn nach hinten" unterzeile="nach der Toilette">
        <ellipse cx="-50" cy="-10" rx="22" ry="40" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <ellipse cx="-50" cy="-10" rx="8" ry="14" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
        <path d="M-50 -50 L30 -50 Q52 -50 52 -10 Q52 30 30 30 L-50 30" fill="none" stroke={F.linie} strokeWidth="4" />
        <Pfeil d="M-70 66 L70 66" farbe={F.leise} breite={5} />
      </Kachel>
    </Zeichnung>
  );
}
