import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Selbst tun bei Nagelpilz: dranbleiben, Wäsche heiß, Schuhe behandeln, Badeschuhe. */
export default function NagelpilzSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: Lack oder Lösung regelmäßig auftragen, bis der Nagel nachgewachsen ist; Socken und Handtücher bei 60 Grad waschen; Schuhe mit einem Mittel gegen Pilze einsprühen und trocknen lassen; in Schwimmbad und Sauna Badeschuhe tragen">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="dranbleiben" unterzeile="bis er nachgewachsen ist">
        {/* Fläschchen mit Pinsel */}
        <rect x="-36" y="-6" width="72" height="72" rx="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="-16" y="-40" width="32" height="34" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M0 -40 L0 -72" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <path d="M-7 -72 L7 -72 L4 -86 L-4 -86 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="2" strokeLinejoin="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="60 Grad waschen" unterzeile="Socken und Handtücher">
        {/* Waschmaschine */}
        <rect x="-60" y="-70" width="120" height="136" rx="14" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-60 -40 L60 -40" stroke={F.linie} strokeWidth="3" />
        <circle cx="0" cy="14" r="36" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <path d="M-24 22 Q-12 6 0 22 Q12 38 24 22" fill="none" stroke={F.petrolHell} strokeWidth="4" strokeLinecap="round" />
        <circle cx="34" cy="-55" r="7" fill={F.kupfer} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Schuhe behandeln" unterzeile="einsprühen, trocknen">
        <path d="M-84 50 L-84 -6 Q-84 -30 -60 -34 L-10 -40 Q10 -62 40 -56 Q86 -40 86 10 L86 50 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-84 50 L86 50" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        <g fill={F.leise}>
          <circle cx="-30" cy="-62" r="5" />
          <circle cx="-8" cy="-74" r="4" />
          <circle cx="-48" cy="-80" r="4" />
          <circle cx="-22" cy="-90" r="5" />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Badeschuhe" unterzeile="Schwimmbad und Sauna">
        {/* Paar Badelatschen von oben */}
        {[-34, 34].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M0 -80 C-26 -80 -30 -40 -28 0 C-26 44 -22 76 0 76 C22 76 26 44 28 0 C30 -40 26 -80 0 -80 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
            <path d="M-28 -34 Q0 -50 28 -34" fill="none" stroke={F.linie} strokeWidth="14" strokeLinecap="round" />
            <path d="M-28 -34 Q0 -50 28 -34" fill="none" stroke={F.petrolDunkel} strokeWidth="8" strokeLinecap="round" />
          </g>
        ))}
      </Kachel>
    </Zeichnung>
  );
}
