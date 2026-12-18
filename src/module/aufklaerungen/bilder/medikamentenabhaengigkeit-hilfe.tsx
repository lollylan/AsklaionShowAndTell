import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Mond } from './seele-sprunggelenk-teile';
import { Praxis } from './seele-weitere-teile';

/** Wege aus der Abhängigkeit: offen sprechen, Regeln für guten Schlaf, Verhaltenstherapie, Suchtberatung. */
export default function MedikamentenabhaengigkeitHilfe() {
  return (
    <Zeichnung titel="Vier Kacheln: mit der Praxis offen sprechen, ohne Vorwurf; Regeln für guten Schlaf mit fester Aufstehzeit; Verhaltenstherapie gegen Schlaflosigkeit; Suchtberatung, kostenlos, auch für Angehörige">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Offen sprechen" unterzeile="ohne Vorwurf">
        <g transform="scale(1.5)">
          <Praxis />
        </g>
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={1.4} etikett="Guter Schlaf" unterzeile="feste Aufstehzeit">
        <g transform="translate(-34 -6)">
          <Mond />
        </g>
        <circle cx="38" cy="8" r="34" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M38 -12 L38 8 L52 18" {...KONTUR} />
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={2.2} etikett="Verhaltenstherapie" unterzeile="gegen Schlaflosigkeit">
        <path d="M-70 -50 H10 Q24 -50 24 -36 V-4 Q24 10 10 10 H-36 L-54 28 V10 H-70 Q-84 10 -84 -4 V-36 Q-84 -50 -70 -50 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M70 -14 H0 Q-14 -14 -14 0 V30 Q-14 44 0 44 H44 L60 62 V44 H70 Q84 44 84 30 V0 Q84 -14 70 -14 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={3} etikett="Suchtberatung" unterzeile="kostenlos, auch Angehörige">
        <circle cx="-30" cy="-34" r="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-66 50 Q-66 -6 -30 -6 Q6 -6 6 50 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="34" cy="-26" r="18" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M4 50 Q4 2 34 2 Q64 2 64 50 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      </Kachel>
    </Zeichnung>
  );
}
