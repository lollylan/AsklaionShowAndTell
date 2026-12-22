import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Blister } from './kinder-mann-frau-teile';
import { Tropfen } from './mann-teile';

/** Vier Ursachen für zu wenig Testosteron, die häufigste (Übergewicht) hervorgehoben. */
export default function TestosteronmangelUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln mit Ursachen für zu wenig Testosteron: hervorgehoben Übergewicht mit Bauchfett; Diabetes und andere lange Krankheiten; Medikamente wie Opioide, Kortison und Anabolika; seltener sind Hoden oder Hirnanhangdrüse selbst erkrankt">
      {/* Übergewicht: Bauch im Profil mit Maßband */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Übergewicht" unterzeile="Bauchfett bremst">
        <path d="M-30 -78 C-20 -40 -34 -10 -30 68 L10 68 C70 50 78 -20 20 -44 C8 -52 8 -66 10 -78 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-32 2 C0 14 44 12 62 -4" fill="none" stroke={F.kupferHell} strokeWidth="8" strokeLinecap="round" />
      </Kachel>

      {/* Diabetes */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Diabetes" unterzeile="und lange Krankheiten">
        <g transform="translate(-26 4)">
          <Tropfen />
        </g>
        <rect x="24" y="-6" width="44" height="44" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M36 8 L56 8 M36 24 L56 24" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>

      {/* Medikamente */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Medikamente" unterzeile="Opioide, Kortison">
        <Blister />
      </Kachel>

      {/* Hoden oder Hirnanhangdrüse: Steuerung von oben nach unten */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Hoden, Steuerung" unterzeile="seltener selbst erkrankt">
        <circle cx="0" cy="-54" r="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M0 -30 L0 0" {...KONTUR} strokeDasharray="2 10" />
        <ellipse cx="-30" cy="36" rx="24" ry="30" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <ellipse cx="30" cy="36" rx="24" ry="30" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      </Kachel>
    </Zeichnung>
  );
}
