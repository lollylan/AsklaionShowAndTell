import { F, KONTUR, Zeichnung } from './bausteine';
import { Handtuch, Tube } from './haut-infekte-teile';
import { Kachel } from './kacheln-teile';

/** Der Wundrose vorbeugen: Fußpilz behandeln, abtrocknen, eincremen, Kompression. */
export default function ErysipelSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln zum Vorbeugen: Fußpilz behandeln; gut abtrocknen, auch zwischen den Zehen; trockene Haut eincremen gegen Risse; Kompressionsstrümpfe bei dicken Beinen">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Fußpilz behandeln" unterzeile="bis er ganz weg ist">
        <Tube />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="gut abtrocknen" unterzeile="auch zwischen den Zehen">
        <Handtuch />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Haut eincremen" unterzeile="gegen Risse">
        <rect x="-62" y="-36" width="124" height="28" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <path d="M-56 -8 L56 -8 L50 56 Q48 64 40 64 L-40 64 Q-48 64 -50 56 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-30 -52 Q0 -80 30 -52" fill="none" stroke={F.creme} strokeWidth="10" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Kompression" unterzeile="bei dicken Beinen">
        <path d="M-30 -80 L22 -80 L22 18 L64 36 Q80 46 72 62 L66 70 L-12 70 Q-34 70 -32 44 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-30 -60 L22 -60 M-30 -36 L22 -36 M-31 -12 L22 -12 M-31 12 L22 12" stroke={F.linie} strokeWidth="3" opacity="0.6" />
      </Kachel>
    </Zeichnung>
  );
}
