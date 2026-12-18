import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';

/** Was bei Raynaud selbst hilft; der Rauchstopp ist hervorgehoben. */
export default function RaynaudSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: den ganzen Körper warm halten mit Handschuhen und Mütze; Taschenwärmer für unterwegs; hervorgehoben: nicht rauchen, denn Rauchen verengt die Gefäße; im Anfall die Hände unter lauwarmes Wasser halten">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Warm halten" unterzeile="Handschuhe, Mütze">
        {/* Fäustling */}
        <path d="M-40 60 L-40 -30 Q-40 -76 0 -76 Q40 -76 40 -30 L40 60 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-40 -6 Q-74 -10 -72 -40 Q-70 -60 -50 -50 L-40 -40" {...KONTUR} fill={F.petrolHell} />
        <rect x="-48" y="40" width="96" height="28" rx="8" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        <path d="M-32 46 L-32 62 M-16 46 L-16 62 M0 46 L0 62 M16 46 L16 62 M32 46 L32 62" stroke={F.linie} strokeWidth="2.5" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Taschenwärmer" unterzeile="für unterwegs">
        <rect x="-56" y="-26" width="112" height="84" rx="20" {...KONTUR} fill={F.kupferHell} />
        <path d="M-36 -10 L36 -10" stroke={F.linie} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <g className="raynaud-selbst-waerme" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
          <path d="M-28 -44 Q-36 -58 -28 -72 M0 -44 Q-8 -58 0 -72 M28 -44 Q20 -58 28 -72" />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Nicht rauchen" unterzeile="verengt die Gefäße">
        <rect x="-62" y="-8" width="110" height="20" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="2" />
        <rect x="28" y="-8" width="20" height="20" rx="3" fill={F.kupferHell} />
        <path d="M60 -20 Q50 -34 60 -48" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Verboten r={70} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Im Anfall" unterzeile="lauwarmes Wasser">
        <path d="M-70 -70 L10 -70 Q30 -70 30 -50 L30 -40 L6 -40 L6 -48 L-70 -48 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        <path d="M18 -34 L18 6" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
        <path d="M-40 54 Q-46 20 -20 14 L50 14 Q66 14 66 26 Q66 38 50 38 L10 38 Q6 54 -10 58 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        <path d="M0 14 L0 38 M22 14 L22 38" stroke={F.linie} strokeWidth="2" opacity="0.6" />
      </Kachel>
    </Zeichnung>
  );
}
