import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Herz, Spritze, Tropfen } from './stoffwechsel-blut-teile';

/** Wie Hepatitis B und C übertragen werden – und wie nicht. */
export default function HepatitisUebertragung() {
  return (
    <Zeichnung titel="Vier Kacheln: Blut, etwa über Spritzen oder Tätowieren; Sex, vor allem bei Hepatitis B; Geburt, von der Mutter aufs Kind; kein Risiko sind Umarmen, Husten und Geschirr">
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Blut" unterzeile="Spritzen, Tätowieren">
        <g transform="translate(-30 4) rotate(-35)">
          <Spritze />
        </g>
        <g transform="translate(56 -30)">
          <Tropfen h={56} />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="Sex" unterzeile="vor allem Hepatitis B">
        <g transform="translate(-26 0) scale(0.85)">
          <Herz />
        </g>
        <g transform="translate(26 0) scale(0.85)">
          <Herz farbe={F.kupferHell} />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Geburt" unterzeile="Mutter auf Kind">
        {/* Baby im Tuch */}
        <path d="M-70 10 Q-70 -36 -26 -36 L54 -36 Q80 -36 80 -4 Q80 40 30 44 L-30 44 Q-70 44 -70 10 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="-34" cy="-6" r="32" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-44 -8 Q-40 -4 -36 -8 M-28 -8 Q-24 -4 -20 -8" {...KONTUR} strokeWidth="3" stroke={F.petrolDunkel} />
        <path d="M4 -20 Q40 -10 66 -20 M4 20 Q40 30 66 16" {...KONTUR} strokeWidth="3" stroke={F.leise} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="kein Risiko" unterzeile="Umarmen, Husten, Geschirr">
        {/* Tasse und Häkchen */}
        <path d="M-70 -40 L10 -40 L4 40 Q2 54 -12 54 L-48 54 Q-62 54 -64 40 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M10 -22 Q40 -22 38 6 Q36 30 6 30" {...KONTUR} />
        <path d="M30 -40 L52 -16 L86 -62" fill="none" stroke={F.petrolHell} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>
    </Zeichnung>
  );
}
