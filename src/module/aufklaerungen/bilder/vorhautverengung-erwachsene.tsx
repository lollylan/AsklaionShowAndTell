import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Tropfen } from './mann-teile';

/** Vier Gründe, warum eine Vorhaut später im Leben eng wird. */
export default function VorhautverengungErwachsene() {
  return (
    <Zeichnung titel="Vier Kacheln mit Gründen für eine später entstandene Vorhautverengung: Narben nach Entzündungen, kleine Einrisse, die Hautkrankheit Lichen sclerosus mit weißlicher, derber Haut, und Diabetes, der Entzündungen fördert">
      {/* Narben: Ring mit Narbenzügen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Narben" unterzeile="nach Entzündungen">
        <ellipse cx="0" cy="-4" rx="70" ry="52" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <ellipse cx="0" cy="-4" rx="26" ry="18" fill={F.tief} stroke={F.kupfer} strokeWidth="6" />
        <path d="M-56 -22 L-34 -12 M-58 14 L-34 6 M56 -22 L34 -12 M58 14 L34 6 M0 -50 L0 -28 M0 42 L0 20" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      {/* Einrisse */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="kleine Einrisse" unterzeile="bei Erektion, beim Sex">
        <ellipse cx="0" cy="-4" rx="70" ry="52" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-30 -40 L-18 -22 L-32 -8 L-16 12 M22 -44 L34 -26 L20 -10 L36 8 L24 26" {...KONTUR} stroke={F.kupfer} strokeWidth={6} />
      </Kachel>

      {/* Lichen sclerosus: weißliche, derbe Flecken */}
      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Lichen sclerosus" unterzeile="Haut weißlich und derb">
        <ellipse cx="0" cy="-4" rx="70" ry="52" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-44 -20 Q-30 -40 -8 -30 Q8 -18 -6 -2 Q-26 8 -42 -2 Z" fill={F.creme} />
        <path d="M10 2 Q30 -12 48 2 Q54 22 34 28 Q12 28 10 2 Z" fill={F.creme} />
        <ellipse cx="-22" cy="26" rx="14" ry="9" fill={F.creme} />
      </Kachel>

      {/* Diabetes: Blutstropfen mit Zuckerwürfel */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Diabetes" unterzeile="fördert Entzündungen">
        <g transform="translate(-26 4)">
          <Tropfen />
        </g>
        <rect x="24" y="-6" width="44" height="44" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M36 8 L56 8 M36 24 L56 24" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
