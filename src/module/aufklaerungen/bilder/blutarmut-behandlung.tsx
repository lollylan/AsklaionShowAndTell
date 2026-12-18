import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Kapsel, Niere, Spritze } from './stoffwechsel-blut-teile';

/** Behandelt wird nach Ursache; eine Transfusion nur bei schwerer Blutarmut. */
export default function BlutarmutBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: bei Eisenmangel Eisen als Tablette oder Infusion; bei Mangel an B12 oder Folsäure Tablette oder Spritze; bei schwachen Nieren ein Hormon als Spritze; hervorgehoben: eine Bluttransfusion nur bei schwerer Blutarmut">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Eisen" unterzeile="Tablette oder Infusion">
        <Kapsel farbe={F.kupfer} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="B12, Folsäure" unterzeile="Tablette oder Spritze">
        <g transform="rotate(-35)">
          <Spritze />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Nieren" unterzeile="Hormon als Spritze">
        <g transform="translate(-30 0)">
          <Niere />
        </g>
        <g transform="translate(50 -10) scale(0.55) rotate(-60)">
          <Spritze />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Transfusion" unterzeile="nur wenn schwer">
        {/* Blutbeutel */}
        <path d="M-50 -60 L50 -60 Q60 -60 60 -50 L60 30 Q60 50 40 50 L-40 50 Q-60 50 -60 30 L-60 -50 Q-60 -60 -50 -60 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <rect x="-40" y="-46" width="80" height="26" rx="4" fill={F.creme} fillOpacity="0.85" />
        <path d="M0 50 L0 76" {...KONTUR} />
      </Kachel>
    </Zeichnung>
  );
}
