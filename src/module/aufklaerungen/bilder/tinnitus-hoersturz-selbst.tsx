import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Was gegen das Ohrgeräusch hilft: keine Stille, Lärmschutz, Entspannung, Austausch. */
export default function TinnitusHoersturzSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: leise Musik im Hintergrund statt völliger Stille; Gehörschutz bei Lärm; Entspannung, Bewegung und Schlaf; Austausch in einer Selbsthilfegruppe">
      {/* leise Musik: Noten */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Keine Stille" unterzeile="leise Hintergrundmusik">
        <path d="M-30 40 L-30 -50 L50 -66 L50 24" fill="none" stroke={F.linie} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-30 -30 L50 -46" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="-46" cy="42" rx="20" ry="14" transform="rotate(-20 -46 42)" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="34" cy="26" rx="20" ry="14" transform="rotate(-20 34 26)" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* Gehörschutz: Kapselgehörschutz */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Lärm meiden" unterzeile="Gehörschutz tragen">
        <path d="M-56 10 C-56 -70 56 -70 56 10" fill="none" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
        <rect x="-82" y="-4" width="44" height="74" rx="20" {...KONTUR} fill={F.kupfer} />
        <rect x="38" y="-4" width="44" height="74" rx="20" {...KONTUR} fill={F.kupfer} />
      </Kachel>

      {/* Entspannung: Mond und Sterne */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Entspannen" unterzeile="Bewegung, guter Schlaf">
        <path d="M-10 -64 A58 58 0 1 0 40 36 A46 46 0 1 1 -10 -64 Z" {...KONTUR} fill={F.petrolHell} />
        <circle cx="52" cy="-44" r="7" fill={F.creme} />
        <circle cx="74" cy="-6" r="5" fill={F.creme} />
      </Kachel>

      {/* Austausch: zwei Sprechblasen */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Austausch" unterzeile="Selbsthilfegruppe">
        <path d="M-80 -60 L10 -60 Q24 -60 24 -46 L24 -6 Q24 8 10 8 L-40 8 L-60 28 L-58 8 L-80 8 Q-94 8 -94 -6 L-94 -46 Q-94 -60 -80 -60 Z" {...KONTUR} fill={F.petrol} />
        <path d="M80 -20 L0 -20 Q-14 -20 -14 -6 L-14 34 Q-14 48 0 48 L46 48 L66 68 L64 48 L80 48 Q94 48 94 34 L94 -6 Q94 -20 80 -20 Z" {...KONTUR} fill={F.petrolHell} />
      </Kachel>
    </Zeichnung>
  );
}
