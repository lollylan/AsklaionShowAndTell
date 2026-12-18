import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';

/** Vorbeugen: Ballaststoffe (Nüsse erlaubt), Bewegung, Rauchstopp, Vorsicht mit Schmerzmitteln. */
export default function DivertikulitisSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: Ballaststoffe, Nüsse und Körner sind erlaubt; täglich bewegen und ein gesundes Gewicht halten; nicht rauchen; hervorgehoben: Schmerzmittel wie Ibuprofen nur nach Rücksprache">
      {/* Ballaststoffe: Brotlaib und Nuss */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Ballaststoffe" unterzeile="Nüsse und Körner erlaubt">
        <path d="M-84 40 L-84 -10 Q-84 -60 -24 -60 Q36 -60 36 -10 L36 40 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-60 -30 L-44 -46 M-30 -30 L-14 -46 M0 -30 L16 -46" {...KONTUR} strokeWidth="3" />
        <ellipse cx="60" cy="30" rx="28" ry="34" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M60 -4 L60 64 M40 14 Q60 24 80 14 M40 46 Q60 36 80 46" fill="none" stroke={F.linie} strokeWidth="2.5" />
      </Kachel>

      {/* Bewegung: Turnschuh */}
      <Kachel spalte={1} zeile={0} ab={1.2} etikett="Bewegung" unterzeile="gesundes Gewicht">
        <path d="M-84 40 L-84 -36 Q-84 -50 -70 -50 L-30 -50 Q-20 -20 10 -14 L60 -4 Q86 2 86 26 L86 40 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-84 40 L86 40 L86 56 L-84 56 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-36 -30 L-16 -24 M-30 -12 L-6 -8" {...KONTUR} strokeWidth="3" />
      </Kachel>

      {/* nicht rauchen */}
      <Kachel spalte={0} zeile={1} ab={1.8} etikett="nicht rauchen" unterzeile="wenig rotes Fleisch">
        <rect x="-62" y="-12" width="110" height="24" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="48" y="-12" width="22" height="24" rx="4" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <Verboten />
      </Kachel>

      {/* Schmerzmittel */}
      <Kachel spalte={1} zeile={1} ab={2.4} warnung etikett="Ibuprofen & Co." unterzeile="nur nach Rücksprache">
        <circle cx="-30" cy="0" r="40" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <path d="M-62 0 L2 0" stroke={F.linie} strokeWidth="3" />
        <circle cx="44" cy="10" r="30" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
      </Kachel>
    </Zeichnung>
  );
}
