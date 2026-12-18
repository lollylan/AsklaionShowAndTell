import { F, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Kapsel, Kuehlakku, Paar } from './kinder-mann-frau-teile';

/** Behandlung der Nebenhodenentzündung: Antibiotikum, Partner mitbehandeln, Hochlagern, Kühlen. */
export default function NebenhodenProstatitisBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln zur Behandlung der Nebenhodenentzündung: ein Antibiotikum für ein bis zwei Wochen, bei einer Geschlechtskrankheit Partnerin oder Partner mitbehandeln lassen, den Hoden hochlagern und kühlen, nicht direkt auf die Haut">
      <Kachel spalte={0} zeile={0} ab={0.2} etikett="Antibiotikum" unterzeile="ein bis zwei Wochen">
        <Kapsel />
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={0.9} etikett="Partner" unterzeile="mitbehandeln lassen">
        <g transform="translate(0 -14)">
          <Paar />
        </g>
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={1.6} etikett="Hochlagern" unterzeile="auf einem kleinen Kissen">
        <g>
          <rect x="-74" y="22" width="148" height="44" rx="22" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <ellipse cx="0" cy="-4" rx="36" ry="28" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
          <Pfeil d="M-56 -10 L-56 -64" farbe={F.leise} />
          <Pfeil d="M56 -10 L56 -64" farbe={F.leise} />
        </g>
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={2.3} etikett="Kühlen" unterzeile="nie direkt auf die Haut">
        <Kuehlakku />
      </Kachel>
    </Zeichnung>
  );
}
