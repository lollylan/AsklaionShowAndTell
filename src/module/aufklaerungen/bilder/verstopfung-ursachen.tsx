import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Häufige Ursachen der Verstopfung; Medikamente sind hervorgehoben. */
export default function VerstopfungUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln mit häufigen Ursachen: wenig Bewegung und viel Sitzen; wenig Ballaststoffe; zu wenig trinken; hervorgehoben: Medikamente wie starke Schmerzmittel oder Eisen">
      {/* wenig Bewegung: Sessel */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="wenig Bewegung" unterzeile="viel Sitzen">
        <path d="M-70 -10 L-70 -64 Q-70 -78 -56 -78 L56 -78 Q70 -78 70 -64 L70 -10" {...KONTUR} fill={F.petrol} />
        <rect x="-86" y="-24" width="32" height="64" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="54" y="-24" width="32" height="64" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="-54" y="0" width="108" height="40" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-70 40 L-70 62 M70 40 L70 62" {...KONTUR} />
      </Kachel>

      {/* wenig Ballaststoffe: Getreideähre */}
      <Kachel spalte={1} zeile={0} ab={1.2} etikett="wenig Ballaststoffe" unterzeile="kaum Vollkorn, Gemüse">
        <path d="M0 70 L0 -80" {...KONTUR} />
        {[-60, -32, -4, 24].map((y) => (
          <g key={y}>
            <ellipse cx="-16" cy={y} rx="12" ry="20" transform={`rotate(-30 -16 ${y})`} fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
            <ellipse cx="16" cy={y} rx="12" ry="20" transform={`rotate(30 16 ${y})`} fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          </g>
        ))}
        <ellipse cx="0" cy="-84" rx="10" ry="18" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* zu wenig trinken: fast leeres Glas */}
      <Kachel spalte={0} zeile={1} ab={1.8} etikett="zu wenig trinken" unterzeile="Stuhl wird hart">
        <path d="M-44 -78 L-34 64 L34 64 L44 -78" {...KONTUR} />
        <path d="M-36.5 30 L-34 62 L34 62 L36.5 30 Z" fill={F.petrolHell} />
        <path d="M-36 30 L36 30" stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* Medikamente: Kapsel und Tablette */}
      <Kachel spalte={1} zeile={1} ab={2.4} warnung etikett="Medikamente" unterzeile="z. B. Opioide, Eisen">
        <g transform="rotate(-35 -20 -10)">
          <rect x="-74" y="-34" width="108" height="48" rx="24" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
          <path d="M-20 -34 L-20 14" stroke={F.linie} strokeWidth="4" />
          <path d="M-74 -10 Q-74 -34 -50 -34 L-20 -34 L-20 14 L-50 14 Q-74 14 -74 -10 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        </g>
        <circle cx="50" cy="34" r="32" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <path d="M24 34 L76 34" stroke={F.linie} strokeWidth="3" />
      </Kachel>
    </Zeichnung>
  );
}
