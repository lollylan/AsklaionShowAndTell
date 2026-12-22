import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Uhr } from './kinder-mann-frau-teile';

/** Vier Kacheln: sofort in die Klinik, nüchtern bleiben, nicht abwarten, bei Jungen mit Bauchweh nachsehen. */
export default function HodenschmerzTun() {
  return (
    <Zeichnung titel="Vier Kacheln zum richtigen Verhalten bei plötzlichem Hodenschmerz: hervorgehoben sofort in die Klinik oder 112; nichts essen und nichts trinken; nicht abwarten, auch nachts; bei Jungen mit Bauchweh nach dem Hoden fragen und nachsehen">
      {/* Klinik: Haus mit Kreuz */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="sofort in die Klinik" unterzeile="oder 112">
        <rect x="-62" y="-56" width="124" height="112" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M0 -36 L0 16 M-26 -10 L26 -10" stroke={F.kupferHell} strokeWidth="12" strokeLinecap="round" />
        <rect x="-14" y="28" width="28" height="28" fill={F.tief} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* nüchtern: Becher, durchgestrichen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="nichts essen" unterzeile="nichts trinken">
        <path d="M-34 -38 L34 -38 L26 44 L-26 44 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-31 -10 L31 -10" stroke={F.linie} strokeWidth="3" />
        <Verboten />
      </Kachel>

      {/* nicht abwarten: Uhr */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="nicht abwarten" unterzeile="auch nachts">
        <Uhr r={60} />
      </Kachel>

      {/* Eltern: Sprechblase mit Fragezeichen */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Bauchweh?" unterzeile="bei Jungen nachsehen">
        <path d="M-70 -60 L70 -60 Q84 -60 84 -46 L84 20 Q84 34 70 34 L-10 34 L-40 64 L-36 34 L-70 34 Q-84 34 -84 20 L-84 -46 Q-84 -60 -70 -60 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-16 -30 Q-16 -44 0 -44 Q18 -44 18 -28 Q18 -16 0 -10 L0 -2" {...KONTUR} strokeWidth={7} />
        <circle cx="0" cy="16" r="5" fill={F.linie} />
      </Kachel>
    </Zeichnung>
  );
}
