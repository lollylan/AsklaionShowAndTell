import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Hilfen bei Long COVID und ME/CFS; die Reha mit Rücksicht auf die Belastungsgrenze ist hervorgehoben. */
export default function LongCovidHilfen() {
  return (
    <Zeichnung titel="Vier Kacheln: Krankschreibung, solange nötig; stufenweise Wiedereingliederung mit langsam steigenden Stunden; hervorgehoben: Reha in einer Klinik, die Belastungsintoleranz kennt; Anträge für Pflegegrad und Schwerbehindertenausweis">
      {/* Krankschreibung: Blatt mit Stempel */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Krankschreibung" unterzeile="solange nötig">
        <path d="M-50 -70 L32 -70 L56 -46 L56 70 L-50 70 Z" {...KONTUR} fill={F.petrol} />
        <path d="M32 -70 L32 -46 L56 -46" {...KONTUR} strokeWidth="3" />
        <path d="M-32 -36 L30 -36 M-32 -14 L36 -14 M-32 8 L16 8" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <circle cx="16" cy="42" r="18" fill="none" stroke={F.kupferHell} strokeWidth="4" />
      </Kachel>

      {/* Wiedereingliederung: Stufen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Wiedereinstieg" unterzeile="Stunden langsam steigern">
        <path d="M-84 66 L-84 30 L-28 30 L-28 -6 L28 -6 L28 -42 L84 -42 L84 66 Z" {...KONTUR} fill={F.petrol} />
        <circle cx="-56" cy="8" r="10" fill={F.kupferHell} />
      </Kachel>

      {/* Reha: Haus mit Bett, hervorgehoben */}
      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Reha" unterzeile="mit Rücksicht auf Grenzen">
        <path d="M-80 -16 L0 -72 L80 -16 L80 66 L-80 66 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-54 54 L-54 16 M-54 34 L54 34 L54 54 M-54 34 L-54 22 Q-54 14 -44 14 L-22 14 L-22 34" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-36" cy="4" r="9" fill={F.kupferHell} />
        <path d="M-20 18 L50 18 Q54 18 54 26 L54 34" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      {/* Anträge: Ausweis */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Anträge" unterzeile="Pflegegrad, Ausweis">
        <rect x="-84" y="-48" width="168" height="108" rx="12" {...KONTUR} fill={F.petrol} />
        <rect x="-68" y="-30" width="48" height="60" rx="6" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
        <circle cx="-44" cy="-10" r="11" fill={F.leise} />
        <path d="M-62 26 Q-44 6 -26 26" fill={F.leise} />
        <path d="M-6 -22 L64 -22 M-6 -2 L64 -2 M-6 18 L40 18" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
