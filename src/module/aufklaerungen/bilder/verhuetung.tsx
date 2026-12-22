import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Die vier Gruppen der Verhütung: Hormone, Spirale, Kondom, Sterilisation. */
export default function Verhuetung() {
  return (
    <Zeichnung titel="Vier Kacheln mit den Gruppen der Verhütung: Hormone als Pille, Ring oder Stäbchen; die Spirale mit Kupfer oder Hormon; das Kondom, das auch vor Infektionen schützt; die Sterilisation als dauerhafte Methode">
      {/* Hormone: Pillenstreifen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Hormone" unterzeile="Pille, Ring, Stäbchen">
        <rect x="-84" y="-52" width="168" height="104" rx="14" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        {[-54, -18, 18, 54].map((x) =>
          [-24, 24].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill={F.creme} stroke={F.leise} strokeWidth="2" />),
        )}
      </Kachel>

      {/* Spirale: T-Form mit Faden */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Spirale" unterzeile="Kupfer oder Hormon">
        <path d="M-56 -50 Q-56 -62 -44 -62 L44 -62 Q56 -62 56 -50" {...KONTUR} strokeWidth={7} />
        <path d="M0 -62 L0 30" {...KONTUR} strokeWidth={7} />
        <path d="M0 -40 L0 18" fill="none" stroke={F.kupfer} strokeWidth="15" strokeDasharray="4 4" />
        <path d="M0 30 Q-10 48 2 66" fill="none" stroke={F.leise} strokeWidth="2.5" strokeLinecap="round" />
      </Kachel>

      {/* Kondom: aufgerollt */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Kondom" unterzeile="schützt auch vor Infekten">
        <path d="M-34 44 L-34 -26 Q-34 -54 -10 -56 Q-10 -72 0 -72 Q10 -72 10 -56 Q34 -54 34 -26 L34 44" {...KONTUR} fill={F.petrolHell} />
        <rect x="-44" y="38" width="88" height="16" rx="8" fill={F.linie} />
      </Kachel>

      {/* Sterilisation: durchtrennter Gang */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Sterilisation" unterzeile="dauerhaft">
        <path d="M-90 -10 Q-56 -40 -22 -10" fill="none" stroke={F.linie} strokeWidth="18" strokeLinecap="round" />
        <path d="M22 -10 Q56 20 90 -10" fill="none" stroke={F.linie} strokeWidth="18" strokeLinecap="round" />
        <path d="M-90 -10 Q-56 -40 -22 -10" fill="none" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
        <path d="M22 -10 Q56 20 90 -10" fill="none" stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
        <path d="M-8 -36 L8 16 M8 -36 L-8 16" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
