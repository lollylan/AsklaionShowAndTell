import { F, KONTUR, Zeichnung } from './bausteine';
import { Glied } from './hand-herz-teile';
import { Kachel } from './kacheln-teile';

/** Hantel waagerecht um (0, 0). */
export function Hantel() {
  return (
    <g>
      <rect x="-50" y="-7" width="100" height="14" rx="5" fill={F.leise} />
      <rect x="-74" y="-34" width="26" height="68" rx="8" {...KONTUR} fill={F.petrolHell} />
      <rect x="48" y="-34" width="26" height="68" rx="8" {...KONTUR} fill={F.petrolHell} />
    </g>
  );
}

/** Wodurch der Golferellenbogen entsteht; hervorgehoben das Zeichen für den gereizten Ellennerv. */
export default function GolferellenbogenUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln: Schrauben und Hämmern, also kräftiges Greifen; schweres Tragen; Klettern, Werfen und Krafttraining; hervorgehoben: sind kleiner Finger und Ringfinger taub, ist der Ellennerv mitgereizt">
      {/* Hammer */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Handwerk" unterzeile="Schrauben, Hämmern">
        <g transform="rotate(-35)">
          <rect x="-8" y="-40" width="16" height="110" rx="6" {...KONTUR} fill={F.leise} />
          <rect x="-46" y="-70" width="84" height="38" rx="8" {...KONTUR} fill={F.petrolHell} />
        </g>
      </Kachel>

      {/* Eimer mit Henkel */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="schwer tragen" unterzeile="immer mit einer Hand">
        <path d="M-50 -14 Q0 -92 50 -14" {...KONTUR} />
        <path d="M-56 -14 H56 L42 60 H-42 Z" {...KONTUR} fill={F.petrolHell} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Sport" unterzeile="Klettern, Werfen, Kraft">
        <Hantel />
      </Kachel>

      {/* Hand von vorn, kleiner Finger und Ringfinger in Kupfer */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Finger taub?" unterzeile="Nerv mitgereizt">
        <Glied d="M-30 -10 L-36 -62" breite={15} />
        <Glied d="M-10 -14 L-10 -74" breite={15} />
        <Glied d="M10 -12 L14 -66" breite={15} farbe={F.kupfer} />
        <Glied d="M28 -6 L38 -48" breite={13} farbe={F.kupfer} />
        <Glied d="M-40 20 L-66 -6" breite={16} />
        <rect x="-42" y="-16" width="80" height="78" rx="22" {...KONTUR} fill={F.petrolHell} />
      </Kachel>
    </Zeichnung>
  );
}
