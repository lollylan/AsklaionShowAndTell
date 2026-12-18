import { F, KONTUR, Zeichnung } from './bausteine';
import { Kamm, Schuessel } from './haut-infekte-teile';
import { Kachel, Verboten } from './kacheln-teile';

/** Was zu Hause bei Kopfläusen nötig ist und was nicht. */
export default function KopflaeuseZuhause() {
  return (
    <Zeichnung titel="Vier Kacheln: Kämme und Bürsten in heißer Seifenlösung reinigen; Bettwäsche und Schlafanzug einmal wechseln; Mützen, Schals und Kuscheltiere drei Tage in eine verschlossene Tüte; keine Insektensprays, großes Putzen ist unnötig">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Kämme, Bürsten" unterzeile="in heißer Seifenlösung">
        <g transform="translate(0 12)">
          <Schuessel />
        </g>
        <g transform="translate(10 -40) rotate(-20) scale(0.6)">
          <Kamm />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Bettwäsche" unterzeile="einmal wechseln">
        <rect x="-80" y="-60" width="80" height="50" rx="22" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M-84 -4 L84 -4 L84 60 L-84 60 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-84 20 L84 20" stroke={F.linie} strokeWidth="3" opacity="0.6" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Mützen, Schals" unterzeile="3 Tage in eine Tüte">
        <path d="M-66 -30 L66 -30 L74 66 L-74 66 Z" {...KONTUR} fill={F.petrolDunkel} />
        <path d="M-20 -30 Q-10 -56 0 -40 Q10 -56 20 -30" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <path d="M-40 40 Q-40 -6 0 -6 Q40 -6 40 40 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <rect x="-46" y="34" width="92" height="18" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="keine Sprays" unterzeile="großes Putzen unnötig">
        <rect x="-22" y="-30" width="44" height="90" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <rect x="-12" y="-50" width="24" height="20" rx="3" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <path d="M18 -44 L34 -50 M18 -40 L36 -36 M18 -36 L32 -24" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Verboten r={70} />
      </Kachel>
    </Zeichnung>
  );
}
