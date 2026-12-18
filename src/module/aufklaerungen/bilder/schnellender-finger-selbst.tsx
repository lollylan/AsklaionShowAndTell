import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Glied, Thermometer } from './hand-herz-teile';
import { Kachel } from './kacheln-teile';

/** Was beim schnellenden Finger selbst hilft; die Warnzeichen sind hervorgehoben. */
export default function SchnellenderFingerSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: den Finger sanft bewegen, ohne Gewalt; Wärme, etwa ein warmes Handbad am Morgen; dicke, gepolsterte Griffe, damit wenig Druck auf die Hohlhand kommt; hervorgehoben: bei Rötung oder Fieber sofort kommen">
      {/* Finger, der sich sanft beugt */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="sanft bewegen" unterzeile="ohne Gewalt">
        <Glied d="M-80 46 L-20 46 Q20 46 30 10 L36 -30" breite={30} />
        <Pfeil d="M-6 -70 Q-40 -56 -52 -18" farbe={F.leise} breite={4} />
      </Kachel>

      {/* Schale mit warmem Wasser */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Wärme" unterzeile="warmes Handbad">
        <path d="M-78 4 L78 4 Q72 66 0 66 Q-72 66 -78 4 Z" {...KONTUR} fill={F.petrol} />
        <ellipse cx="0" cy="4" rx="78" ry="10" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <path
          d="M-34 -20 Q-44 -38 -34 -54 Q-24 -70 -34 -84 M0 -20 Q-10 -38 0 -54 Q10 -70 0 -84 M34 -20 Q24 -38 34 -54 Q44 -70 34 -84"
          fill="none"
          stroke={F.leise}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </Kachel>

      {/* Werkzeug mit dickem, gepolstertem Griff */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Griffe polstern" unterzeile="wenig Druck">
        <rect x="-86" y="-22" width="130" height="50" rx="25" {...KONTUR} fill={F.petrolHell} />
        <path d="M-58 -20 V26 M-30 -20 V26 M-2 -20 V26 M26 -20 V26" stroke={F.linie} strokeWidth="3" opacity="0.6" />
        <rect x="44" y="-8" width="22" height="22" fill={F.leise} />
        <rect x="64" y="-50" width="26" height="100" rx="6" {...KONTUR} fill={F.leise} />
      </Kachel>

      {/* Warnzeichen */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Rötung, Fieber" unterzeile="sofort kommen">
        <Thermometer />
      </Kachel>
    </Zeichnung>
  );
}
