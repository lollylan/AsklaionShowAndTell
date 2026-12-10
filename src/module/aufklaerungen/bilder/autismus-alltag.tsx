import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Was Menschen mit Autismus im Alltag und in der Praxis hilft. */
export default function AutismusAlltag() {
  return (
    <Zeichnung titel="Vier Kacheln: ein Bildplan zeigt feste Abläufe; Kopfhörer halten Reize fern; ein Rückzugsort zum Ruhe tanken; hervorgehoben: Sagen Sie uns, was hilft, etwa ein ruhiger Termin">
      {/* Bildplan: drei Karten mit Sonne, Teller, Bett */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Bildplan" unterzeile="feste Abläufe">
        {[-100, -22, 56].map((x) => (
          <rect key={x} x={x} y="-40" width="44" height="64" rx="6" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        ))}
        <circle cx="-78" cy="-8" r="10" fill={F.kupferHell} />
        <path d="M-78 -30 L-78 -24 M-78 8 L-78 14 M-100 -8 L-94 -8 M-62 -8 L-56 -8" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="0" cy="-4" rx="14" ry="8" fill="none" stroke={F.linie} strokeWidth="3" />
        <path d="M-18 -24 L-18 14 M18 -24 L18 14" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        <path d="M62 4 L94 4 M62 4 L62 -8 Q62 -14 68 -14 L76 -14 L76 4 M62 14 L62 4 M94 14 L94 -2" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <Pfeil d="M-52 -8 L-26 -8" farbe={F.leise} breite={3} />
        <Pfeil d="M26 -8 L52 -8" farbe={F.leise} breite={3} />
      </Kachel>

      {/* Kopfhörer */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Kopfhörer" unterzeile="weniger Reize">
        <path d="M-58 24 L-58 -6 A58 58 0 0 1 58 -6 L58 24" {...KONTUR} strokeWidth="9" />
        <rect x="-80" y="6" width="38" height="62" rx="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="42" y="6" width="38" height="62" rx="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-104 20 Q-112 37 -104 54 M104 20 Q112 37 104 54" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" />
      </Kachel>

      {/* Rückzugsort: Tür einen Spalt offen, Mond */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Rückzugsort" unterzeile="Ruhe tanken">
        <rect x="-58" y="-60" width="84" height="126" rx="4" {...KONTUR} fill={F.tief} />
        <path d="M-58 -60 L4 -48 L4 78 L-58 66 Z" {...KONTUR} fill={F.petrol} />
        <circle cx="-10" cy="10" r="5" fill={F.linie} />
        <path d="M66 -60 A26 26 0 1 0 86 -18 A20 20 0 1 1 66 -60 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      </Kachel>

      {/* In der Praxis: Sprechblase mit Uhr */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Sagen Sie es uns" unterzeile="ruhiger Termin">
        <path d="M-70 -64 L70 -64 Q82 -64 82 -52 L82 30 Q82 42 70 42 L-20 42 L-46 66 L-40 42 L-70 42 Q-82 42 -82 30 L-82 -52 Q-82 -64 -70 -64 Z" {...KONTUR} fill={F.petrol} />
        <circle cx="0" cy="-10" r="36" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <path d="M0 -10 L0 -34 M0 -10 L18 2" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
