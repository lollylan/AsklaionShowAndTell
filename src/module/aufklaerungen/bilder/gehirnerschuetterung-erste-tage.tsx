import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Stielglas } from './nerven-weitere-teile';

/** Die ersten zwei Tage nach einer Gehirnerschütterung in vier Kacheln. */
export default function GehirnerschuetterungErsteTage() {
  return (
    <Zeichnung titel="Vier Kacheln für die ersten zwei Tage nach einer Gehirnerschütterung: Ruhe für ein bis zwei Tage; Handy, Computer und Fernseher aus; nicht allein bleiben; kein Alkohol und nicht Auto fahren">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Ruhe" unterzeile="ein bis zwei Tage">
        {/* Bett mit Kissen und Decke */}
        <path d="M-96 -30 L-96 56 M96 6 L96 56" {...KONTUR} strokeWidth="6" />
        <rect x="-96" y="14" width="192" height="28" rx="6" {...KONTUR} fill={F.petrol} />
        <rect x="-84" y="-10" width="50" height="24" rx="10" {...KONTUR} strokeWidth="3" fill={F.creme} />
        <circle cx="-58" cy="-30" r="20" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
        <path d="M-30 14 Q-26 -14 10 -12 L86 -8 Q94 -6 94 14 Z" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.1} etikett="Bildschirm aus" unterzeile="Handy, Computer, TV">
        <rect x="-30" y="-62" width="60" height="112" rx="10" {...KONTUR} fill={F.petrol} />
        <rect x="-22" y="-50" width="44" height="78" rx="3" fill={F.creme} />
        <circle cx="0" cy="39" r="5" fill={F.linie} />
        <g transform="translate(0 -6)">
          <Verboten r={70} />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.7} etikett="Nicht allein" unterzeile="jemand sieht nach Ihnen">
        <circle cx="-36" cy="-36" r="24" {...KONTUR} fill={F.petrolHell} />
        <path d="M-78 56 Q-78 2 -36 2 Q6 2 6 56 Z" {...KONTUR} fill={F.petrolHell} />
        <circle cx="42" cy="-30" r="22" {...KONTUR} fill={F.kupferHell} />
        <path d="M4 56 Q4 6 42 6 Q80 6 80 56 Z" {...KONTUR} fill={F.kupferHell} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.3} warnung etikett="Kein Alkohol" unterzeile="und nicht Auto fahren">
        <g transform="translate(0 8)">
          <Stielglas />
        </g>
        <g transform="translate(0 -6)">
          <Verboten r={70} />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
