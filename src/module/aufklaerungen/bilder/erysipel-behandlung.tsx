import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Behandlung der Wundrose in vier Kacheln; der schwere Verlauf mit Klinik ist hervorgehoben. */
export default function ErysipelBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: Penicillin als Tabletten, meist sieben bis zehn Tage; der Rand der Rötung wird mit einem Stift angezeichnet, um den Verlauf zu sehen; das Bein hochlagern und schonen; hervorgehoben: bei schwerem Verlauf Infusion im Krankenhaus">
      {/* Tabletten */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Penicillin" unterzeile="meist 7 bis 10 Tage">
        <rect x="-76" y="-46" width="152" height="92" rx="14" {...KONTUR} fill={F.petrolHell} />
        {[-48, -16, 16, 48].map((x) =>
          [-18, 18].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill={F.creme} stroke={F.linie} strokeWidth="2.5" />),
        )}
      </Kachel>

      {/* Rand anzeichnen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Rand anzeichnen" unterzeile="zeigt den Verlauf">
        <path d="M-58 -30 L-30 -46 L-4 -30 L24 -44 L46 -20 L40 10 L52 36 L20 46 L-8 34 L-36 48 L-56 22 L-48 -4 Z" fill={F.kupfer} />
        <path
          d="M-72 -36 L-32 -60 L-4 -42 L26 -58 L60 -24 L54 10 L66 44 L22 60 L-8 48 L-38 62 L-70 28 L-62 -4 Z"
          fill="none"
          stroke={F.creme}
          strokeWidth="3.5"
          strokeDasharray="8 7"
          strokeLinejoin="round"
        />
        <g transform="rotate(-40 62 44)">
          <rect x="54" y="-30" width="16" height="74" rx="3" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <path d="M54 44 L62 60 L70 44 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        </g>
      </Kachel>

      {/* Bein hochlagern */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Bein hochlagern" unterzeile="und schonen">
        <rect x="-6" y="20" width="96" height="44" rx="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d="M-90 52 L-14 52 L56 2 L62 -30" fill="none" stroke={F.linie} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-90 52 L-14 52 L56 2 L62 -30" fill="none" stroke={F.petrol} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-40 -46 L-40 -76 M-54 -62 L-40 -78 L-26 -62" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      {/* Klinik */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="schwerer Verlauf" unterzeile="Infusion im Krankenhaus">
        <line x1="-60" y1="-80" x2="-60" y2="70" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <line x1="-76" y1="-74" x2="-20" y2="-74" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <rect x="-40" y="-66" width="44" height="70" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="-40" y="-30" width="44" height="34" rx="0" fill={F.kupferHell} opacity="0.8" />
        <path d="M-18 4 L-18 20 Q-18 50 20 50 L76 50" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        <circle cx="-18" cy="28" r="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="2" />
      </Kachel>
    </Zeichnung>
  );
}
