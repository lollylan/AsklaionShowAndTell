import { F, KONTUR, Zeichnung } from './bausteine';
import { Flasche, Sonne } from './haut-flecken-teile';
import { Tube } from './haut-infekte-teile';
import { Kachel } from './kacheln-teile';

/** Behandlung und Alltag: Cremes, UV-B-Lichttherapie, Abdecken (Camouflage), Sonnenschutz für die weißen Stellen. */
export default function VitiligoBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: Cremes, die die Abwehr in der Haut beruhigen; Lichttherapie mit UV-B-Licht zwei- bis dreimal pro Woche; Abdecken mit spezieller Schminke; hervorgehoben: Sonnenschutz für die weißen Stellen">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Cremes" unterzeile="beruhigen die Abwehr">
        <g transform="translate(-10 0)">
          <Tube />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.2} etikett="UV-B-Licht" unterzeile="2–3 × pro Woche">
        <rect x="-80" y="-74" width="160" height="34" rx="10" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <path d="M-64 -57 L64 -57" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" />
        <g fill="none" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round">
          {[-50, 0, 50].map((x) => (
            <path key={x} d={`M${x} -30 q8 8 0 16 q-8 8 0 16 q8 8 0 16`} />
          ))}
        </g>
        <path d="M-70 40 Q-70 30 -60 30 L60 30 Q70 30 70 40 L70 58 L-70 58 Z" {...KONTUR} fill={F.petrol} />
        <ellipse cx="0" cy="38" rx="26" ry="7" fill={F.creme} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.9} etikett="Abdecken" unterzeile="Camouflage">
        <circle cx="-30" cy="0" r="52" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <path d="M-30 -52 A52 52 0 0 1 -30 52 Z" fill={F.creme} opacity="0.9" />
        <path d="M-30 -52 A52 52 0 0 0 -30 52 Z" fill={F.petrol} />
        <circle cx="-30" cy="0" r="52" {...KONTUR} strokeWidth="3" />
        <g transform="translate(52 -10) rotate(-30)">
          <rect x="-12" y="-46" width="24" height="70" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <path d="M-10 -46 Q0 -70 10 -46 Z" fill={F.petrol} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.6} warnung etikett="Sonnenschutz" unterzeile="für die weißen Stellen">
        <g transform="translate(-36 20) scale(0.7)">
          <Flasche farbe={F.kupferHell} />
        </g>
        <g transform="translate(46 -30)">
          <Sonne r={22} />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
