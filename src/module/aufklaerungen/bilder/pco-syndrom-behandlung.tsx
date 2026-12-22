import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vier Bausteine der Behandlung beim PCO-Syndrom. */
export default function PcoSyndromBehandlung() {
  return (
    <Zeichnung titel="Vier Bausteine der Behandlung: Bewegung und Abnehmen wirken auf das Insulin; die Pille regelt den Zyklus; Metformin verbessert die Insulinwirkung; bei Kinderwunsch wird der Eisprung mit Tabletten ausgelöst">
      {/* Bewegung: Hantel */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Bewegung" unterzeile="wirkt auf das Insulin">
        <path d="M-50 0 L50 0" {...KONTUR} strokeWidth={8} />
        <rect x="-74" y="-36" width="24" height="72" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="50" y="-36" width="24" height="72" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="-92" y="-22" width="18" height="44" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="74" y="-22" width="18" height="44" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      </Kachel>

      {/* Pille: Streifen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Antibabypille" unterzeile="regelt den Zyklus">
        <rect x="-84" y="-52" width="168" height="104" rx="14" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        {[-54, -18, 18, 54].map((x) =>
          [-24, 24].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill={F.creme} stroke={F.leise} strokeWidth="2" />),
        )}
      </Kachel>

      {/* Metformin: Tablette mit Bruchkerbe */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Metformin" unterzeile="Insulin wirkt besser">
        <g transform="rotate(-20)">
          <rect x="-70" y="-30" width="140" height="60" rx="30" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <path d="M0 -28 L0 28" stroke={F.leise} strokeWidth="3" />
        </g>
      </Kachel>

      {/* Kinderwunsch: Eizelle verlässt das Eibläschen */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Kinderwunsch" unterzeile="Eisprung auslösen">
        <circle cx="-16" cy="12" r="46" {...KONTUR} fill={F.petrol} />
        <path d="M22 -24 L50 -50" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
        <circle cx="64" cy="-62" r="17" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      </Kachel>
    </Zeichnung>
  );
}
