import { F, KONTUR, Zeichnung } from './bausteine';
import { Blister, Zigarette } from './ced-teile';
import { Kachel, Verboten } from './kacheln-teile';

/** Was Sie bei einem Geschwür selbst tun können; Schmerzmittel nur nach Rücksprache ist hervorgehoben. */
export default function MagengeschwuerSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: alle Tabletten nach Plan nehmen, bis zum Ende; zum Kontrolltest kommen; hervorgehoben: Schmerzmittel wie Ibuprofen nur nach Rücksprache; nicht rauchen und wenig Alkohol">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="alle Tabletten" unterzeile="nach Plan, bis zum Ende">
        <Blister />
      </Kachel>

      {/* Kontrolltest: Atemtest-Beutel */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Kontrolltest" unterzeile="nicht vergessen">
        <path d="M-50 -40 Q-50 -70 -20 -70 L30 -70 Q60 -70 60 -40 L60 40 Q60 70 30 70 L-20 70 Q-50 70 -50 40 Z" {...KONTUR} fill={F.petrolHell} />
        <rect x="-62" y="-14" width="24" height="28" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M-80 0 L-62 0" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <path d="M-20 -20 L20 -20 M-20 4 L30 4 M-20 28 L10 28" stroke={F.linie} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Schmerzmittel" unterzeile="nur nach Rücksprache">
        <g transform="translate(-24 18) scale(0.7)">
          <Blister />
        </g>
        <path d="M30 -78 L96 -78 Q108 -78 108 -66 L108 -26 Q108 -14 96 -14 L62 -14 L46 2 L48 -14 L30 -14 Q18 -14 18 -26 L18 -66 Q18 -78 30 -78 Z" fill={F.creme} stroke={F.kupfer} strokeWidth="4" strokeLinejoin="round" />
        <text x="63" y="-34" textAnchor="middle" fontSize="40" fontWeight="700" fill={F.kupfer}>
          ?
        </text>
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="nicht rauchen" unterzeile="wenig Alkohol">
        <g transform="translate(10 0) scale(0.8)">
          <Zigarette />
        </g>
        <Verboten />
      </Kachel>
    </Zeichnung>
  );
}
