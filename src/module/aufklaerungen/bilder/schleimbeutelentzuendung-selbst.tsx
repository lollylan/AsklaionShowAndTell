import { F, KONTUR, Zeichnung } from './bausteine';
import { Glied, Thermometer } from './hand-herz-teile';
import { Kachel } from './kacheln-teile';

/** Was bei einer Schleimbeutelentzündung selbst hilft; die Warnzeichen sind hervorgehoben. */
export default function SchleimbeutelentzuendungSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: beim Knien ein Kniekissen benutzen; bei Schmerzen an der Hüfte nachts ein Kissen zwischen die Knie; kleine Wunden über dem Gelenk sauber halten und abdecken; hervorgehoben: bei Rötung oder Fieber sofort kommen">
      {/* Bein kniet auf einem Kissen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Kniekissen" unterzeile="beim Knien">
        <rect x="-86" y="34" width="120" height="34" rx="16" {...KONTUR} fill={F.kupferHell} />
        <Glied d="M-20 -80 L-26 20 L86 34" breite={34} />
      </Kachel>

      {/* zwei Knie mit Kissen dazwischen, von oben */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Kissen" unterzeile="zwischen die Knie">
        <Glied d="M-86 -30 L80 -30" breite={34} />
        <Glied d="M-86 44 L80 44" breite={34} />
        <rect x="-10" y="-8" width="64" height="30" rx="12" {...KONTUR} fill={F.kupferHell} />
      </Kachel>

      {/* Pflaster */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Wunden abdecken" unterzeile="sauber halten">
        <g transform="rotate(-25)">
          <rect x="-86" y="-26" width="172" height="52" rx="26" {...KONTUR} fill={F.kupferHell} />
          <rect x="-30" y="-20" width="60" height="40" rx="6" fill={F.creme} />
          <g fill={F.petrol}>
            <circle cx="-58" cy="-8" r="3" />
            <circle cx="-58" cy="8" r="3" />
            <circle cx="58" cy="-8" r="3" />
            <circle cx="58" cy="8" r="3" />
          </g>
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Rötung, Fieber" unterzeile="sofort kommen">
        <Thermometer />
      </Kachel>
    </Zeichnung>
  );
}
