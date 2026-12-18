import { F, KONTUR, Zeichnung } from './bausteine';
import { Hand, Handtuch, Tropfen } from './haut-infekte-teile';
import { Kachel } from './kacheln-teile';

/** Selbst tun bei Furunkel: nicht ausdrücken (Gefahrenzone im Gesicht), warm umschlagen, Hygiene. */
export default function AbszessSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben: nicht ausdrücken, vor allem nicht im Gesicht zwischen Nase und Oberlippe; warme, feuchte Umschläge mehrmals täglich; Hände waschen nach dem Berühren; ein eigenes Handtuch benutzen">
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="nicht ausdrücken" unterzeile="vor allem im Gesicht">
        <ellipse cx="0" cy="-4" rx="62" ry="76" {...KONTUR} fill={F.creme} />
        <circle cx="-22" cy="-26" r="6" fill={F.tief} />
        <circle cx="22" cy="-26" r="6" fill={F.tief} />
        <path d="M0 -24 L-10 12 L10 12" fill="none" stroke={F.tief} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M-20 34 Q0 44 20 34" fill="none" stroke={F.tief} strokeWidth="3" strokeLinecap="round" />
        <path d="M0 -40 L-36 46 L36 46 Z" fill={F.kupfer} opacity="0.45" stroke={F.kupfer} strokeWidth="4" strokeLinejoin="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="warme Umschläge" unterzeile="mehrmals täglich">
        <path d="M-74 0 Q-74 -14 -60 -14 L60 -14 Q74 -14 74 0 L74 40 Q74 54 60 54 L-60 54 Q-74 54 -74 40 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-74 20 L74 20" stroke={F.linie} strokeWidth="3" opacity="0.6" />
        <path d="M-34 -32 Q-42 -50 -34 -70 M0 -30 Q-8 -50 0 -76 M34 -32 Q26 -50 34 -70" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Hände waschen" unterzeile="nach dem Berühren">
        <g transform="translate(-14 6) scale(0.9)">
          <Hand />
        </g>
        <Tropfen x={56} y={-50} />
        <Tropfen x={70} y={-8} r={7} />
        <Tropfen x={52} y={30} r={8} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="eigenes Handtuch" unterzeile="nicht teilen">
        <Handtuch />
      </Kachel>
    </Zeichnung>
  );
}
