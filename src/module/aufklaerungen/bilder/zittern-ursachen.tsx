import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Kapsel } from './nerven-teile';
import { Roehrchen, Tasse } from './nerven-weitere-teile';

/** Was Zittern verstärkt oder auslöst, und was wir deshalb prüfen. */
export default function ZitternUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln zu Ursachen von Zittern: Kaffee und Aufregung verstärken jedes Zittern; Medikamente, zum Beispiel Asthmasprays; eine Überfunktion der Schilddrüse; deshalb eine Blutprobe mit dem Schilddrüsenwert">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Kaffee, Aufregung" unterzeile="verstärken jedes Zittern">
        <g transform="translate(-6 14) scale(0.95)">
          <Tasse />
        </g>
        <path d="M-30 -52 Q-40 -66 -30 -80 M-4 -52 Q-14 -66 -4 -80 M22 -52 Q12 -66 22 -80" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.1} etikett="Medikamente" unterzeile="zum Beispiel Asthmaspray">
        <g transform="translate(-40 -22)">
          <Kapsel />
        </g>
        <g transform="translate(34 24)">
          <Kapsel drehung={20} />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.7} etikett="Schilddrüse" unterzeile="Überfunktion">
        {/* Hals von vorn mit Schilddrüse */}
        <path d="M-52 -84 Q-40 -10 -74 66 M52 -84 Q40 -10 74 66" {...KONTUR} />
        <path d="M-10 -40 Q0 -34 10 -40 Q44 -34 40 14 Q36 34 20 22 Q10 12 0 14 Q-10 12 -20 22 Q-36 34 -40 14 Q-44 -34 -10 -40 Z" {...KONTUR} strokeWidth="3" fill={F.kupfer} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.3} etikett="Blutprobe" unterzeile="Schilddrüsenwert">
        <g transform="translate(0 -4) rotate(18)">
          <Roehrchen />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
