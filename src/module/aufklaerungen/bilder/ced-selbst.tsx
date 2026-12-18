import { F, KONTUR, Zeichnung } from './bausteine';
import { Blister, Teller, Zigarette } from './ced-teile';
import { Kachel, Verboten } from './kacheln-teile';

/** Was Menschen mit CED selbst tun können; der Rauchstopp ist hervorgehoben. */
export default function CedSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: Medikamente regelmäßig nehmen, auch in guten Zeiten; hervorgehoben: nicht rauchen, vor allem bei Morbus Crohn; regelmäßige Darmspiegelung zur Krebsvorsorge; ausgewogen essen, im Schub leichte Kost">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Medikamente" unterzeile="auch in guten Zeiten">
        <Blister />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="nicht rauchen" unterzeile="vor allem bei Crohn">
        <g transform="translate(10 0) scale(0.8)">
          <Zigarette />
        </g>
        <Verboten />
      </Kachel>

      {/* Darmspiegelung: Dickdarm mit Lupe */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Darmspiegelung" unterzeile="regelmäßig zur Vorsorge">
        <path d="M-70 50 L-70 -40 Q-70 -60 -50 -60 L30 -60 Q50 -60 50 -40 L50 10" {...KONTUR} strokeWidth="26" />
        <path d="M-70 50 L-70 -40 Q-70 -60 -50 -60 L30 -60 Q50 -60 50 -40 L50 10" {...KONTUR} stroke={F.petrol} strokeWidth="18" />
        <circle cx="30" cy="30" r="34" fill={F.tief} fillOpacity="0.6" stroke={F.linie} strokeWidth="5" />
        <path d="M54 54 L80 80" stroke={F.linie} strokeWidth="9" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="ausgewogen essen" unterzeile="im Schub leichte Kost">
        <Teller>
          <circle cx="-14" cy="-8" r="16" fill={F.petrolHell} />
          <rect x="2" y="2" width="28" height="20" rx="6" fill={F.kupferHell} />
          <circle cx="-4" cy="20" r="10" fill={F.petrol} />
        </Teller>
      </Kachel>
    </Zeichnung>
  );
}
