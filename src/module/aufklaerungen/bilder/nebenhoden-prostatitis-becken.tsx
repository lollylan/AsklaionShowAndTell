import { F, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Blister, Gehen, Waermflasche } from './kinder-mann-frau-teile';

/** Chronische Beckenschmerzen: mehrere Bausteine zusammen. */
export default function NebenhodenProstatitisBecken() {
  return (
    <Zeichnung titel="Vier Kacheln, die bei chronischen Beckenschmerzen zusammen helfen: Tabletten, die die Prostata entspannen, Wärme, Physiotherapie für den Beckenboden sowie Bewegung und Ruhe vor Stress">
      <Kachel spalte={0} zeile={0} ab={0.2} etikett="Tabletten" unterzeile="entspannen die Prostata">
        <Blister />
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={0.9} etikett="Wärme" unterzeile="Wärmflasche, Sitzbad">
        <g transform="translate(0 10)">
          <Waermflasche />
        </g>
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={1.6} etikett="Beckenboden" unterzeile="Physiotherapie">
        <g>
          <path d="M-74 -40 Q-70 50 0 54 Q70 50 74 -40" fill="none" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
          <path d="M-60 6 Q0 44 60 6" fill="none" stroke={F.petrolHell} strokeWidth="12" strokeLinecap="round" />
          <path d="M-30 -30 Q0 -6 30 -30" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
          <path d="M-30 -56 Q0 -32 30 -56" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        </g>
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={2.3} etikett="Bewegung" unterzeile="und weniger Stress">
        <g transform="translate(0 4)">
          <Gehen />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
