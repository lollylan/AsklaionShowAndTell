import { F, KONTUR, Zeichnung } from './bausteine';
import { Schuessel } from './haut-infekte-teile';
import { Kachel } from './kacheln-teile';

/** Selbst tun beim eingewachsenen Zehennagel; Diabetes hervorgehoben. */
export default function EingewachsenerZehennagelSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: Nägel gerade schneiden, die Ecken nicht kürzen; bequeme Schuhe mit Platz für die Zehen; bei Rötung täglich ein warmes Fußbad; hervorgehoben: mit Diabetes nicht selbst schneiden, sondern zur medizinischen Fußpflege">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="gerade schneiden" unterzeile="Ecken nicht kürzen">
        <rect x="-40" y="-30" width="80" height="96" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d="M-70 -46 L26 -46" stroke={F.creme} strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" />
        <g transform="translate(58 -46)">
          <path d="M14 -6 L-30 4 M14 6 L-30 -4" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
          <circle cx="24" cy="-11" r="9" {...KONTUR} strokeWidth={3} />
          <circle cx="24" cy="11" r="9" {...KONTUR} strokeWidth={3} />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="weite Schuhe" unterzeile="Platz für die Zehen">
        <path d="M-84 50 L-84 -6 Q-84 -30 -60 -34 L-10 -40 Q10 -62 40 -56 Q86 -40 86 10 L86 50 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-84 50 L86 50" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="warmes Fußbad" unterzeile="bei Rötung täglich">
        <Schuessel />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="mit Diabetes" unterzeile="zur Fußpflege gehen">
        <path d="M0 -70 C0 -70 -40 -18 -40 10 A40 40 0 0 0 40 10 C40 -18 0 -70 0 -70 Z" {...KONTUR} fill={F.kupfer} />
      </Kachel>
    </Zeichnung>
  );
}
