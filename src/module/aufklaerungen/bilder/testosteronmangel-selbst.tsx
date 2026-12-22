import { F, Pfeil, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Kapsel } from './kinder-mann-frau-teile';

/** Vier Kacheln: am Bauch abnehmen, Krafttraining, keine Hormonmittel auf eigene Faust, Vorsicht mit dem Gel. */
export default function TestosteronmangelSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: am Bauch abnehmen; regelmäßig bewegen, am besten mit Krafttraining; hervorgehoben keine Anabolika und keine Hormonmittel aus dem Internet; beim Gel Hände waschen und die Stelle bedecken">
      {/* Bauch abnehmen: Maßband um die Taille, Pfeile nach innen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="abnehmen" unterzeile="vor allem am Bauch">
        <ellipse cx="0" cy="-2" rx="50" ry="58" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-50 -2 L50 -2" stroke={F.kupferHell} strokeWidth="10" strokeLinecap="round" />
        <Pfeil d="M-88 -2 L-62 -2" breite={4} />
        <Pfeil d="M88 -2 L62 -2" breite={4} />
      </Kachel>

      {/* Krafttraining: Hantel */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Krafttraining" unterzeile="regelmäßig bewegen">
        <rect x="-44" y="-8" width="88" height="16" rx="4" fill={F.leise} stroke={F.linie} strokeWidth="3" />
        <rect x="-66" y="-40" width="24" height="80" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="42" y="-40" width="24" height="80" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="-84" y="-24" width="16" height="48" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <rect x="68" y="-24" width="16" height="48" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      </Kachel>

      {/* keine Mittel auf eigene Faust */}
      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="keine Anabolika" unterzeile="nichts aus dem Internet">
        <Kapsel />
        <Verboten />
      </Kachel>

      {/* Gel: Hand unter Wasser */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Hände waschen" unterzeile="Gel-Stelle bedecken">
        <path d="M-46 62 L-46 10 Q-46 -2 -36 -2 Q-28 -2 -28 10 L-28 -40 Q-28 -52 -18 -52 Q-10 -52 -10 -40 L-10 -52 Q-10 -64 0 -64 Q10 -64 10 -52 L10 -40 Q10 -52 20 -52 Q28 -52 28 -40 L28 -22 Q28 -34 38 -34 Q46 -34 46 -22 L46 30 Q46 62 14 62 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {[
          [66, -50],
          [76, -6],
          [64, 36],
        ].map(([x, y]) => (
          <path key={y} d={`M${x} ${y - 12} C${x} ${y - 12} ${x - 9} ${y} ${x - 9} ${y + 4} A9 9 0 0 0 ${x + 9} ${y + 4} C${x + 9} ${y} ${x} ${y - 12} ${x} ${y - 12} Z`} fill={F.creme} stroke={F.linie} strokeWidth="2.5" />
        ))}
      </Kachel>
    </Zeichnung>
  );
}
