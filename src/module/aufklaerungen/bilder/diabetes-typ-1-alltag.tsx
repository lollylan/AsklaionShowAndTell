import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Alltag mit Typ-1-Diabetes: Sport, Krankheitstage, Autofahren, Kontrollen. */
export default function DiabetesTyp1Alltag() {
  return (
    <Zeichnung titel="Vier Kacheln: Sport – vorher messen, Traubenzucker dabei; hervorgehoben bei Krankheit – öfter messen, auch die Ketone; Autofahren – vorher messen; Kontrollen von Augen, Nieren und Füßen">
      {/* Sport: Hantel */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Sport" unterzeile="vorher messen">
        <path d="M-50 0 L50 0" {...KONTUR} strokeWidth="10" />
        <rect x="-80" y="-40" width="24" height="80" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="-56" y="-28" width="16" height="56" rx="5" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <rect x="56" y="-40" width="24" height="80" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="40" y="-28" width="16" height="56" rx="5" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* Krank: Fieberthermometer */}
      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="Krank" unterzeile="öfter messen, Ketone">
        <g transform="rotate(35)">
          <rect x="-14" y="-74" width="28" height="104" rx="14" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <rect x="-6" y="-40" width="12" height="70" fill={F.kupfer} />
          <circle cx="0" cy="42" r="24" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
          <path d="M14 -56 L4 -56 M14 -40 L4 -40 M14 -24 L4 -24" stroke={F.petrolDunkel} strokeWidth="3" />
        </g>
      </Kachel>

      {/* Autofahren: Auto von der Seite */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Autofahren" unterzeile="vorher messen">
        <path d="M-84 20 L-84 -4 Q-84 -16 -70 -18 L-46 -20 L-24 -50 Q-18 -56 -8 -56 L40 -56 Q50 -56 56 -48 L74 -20 Q86 -16 86 -4 L86 20 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-36 -22 L-18 -46 L10 -46 L10 -22 Z M20 -22 L20 -46 L44 -46 L60 -22 Z" fill={F.tief} />
        <circle cx="-48" cy="22" r="20" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <circle cx="52" cy="22" r="20" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      </Kachel>

      {/* Kontrollen: Auge */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Kontrollen" unterzeile="Augen, Nieren, Füße">
        <path d="M-84 0 Q0 -70 84 0 Q0 70 -84 0 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <circle r="30" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <circle r="13" fill={F.tief} />
        <circle cx="9" cy="-9" r="5" fill={F.creme} />
      </Kachel>
    </Zeichnung>
  );
}
