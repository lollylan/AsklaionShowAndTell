import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Häufige Ursachen für trockene Augen in vier Kacheln. */
export default function TrockenesAugeUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln mit häufigen Ursachen: langes Arbeiten am Bildschirm, weil man seltener blinzelt; trockene Heizungsluft; Alter und Hormone, etwa in den Wechseljahren; manche Medikamente">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Bildschirm" unterzeile="seltener blinzeln">
        <rect x="-78" y="-66" width="156" height="100" rx="10" {...KONTUR} fill={F.petrol} />
        <path d="M-56 -40 L30 -40 M-56 -18 L50 -18 M-56 4 L10 4" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
        <path d="M-24 34 L-30 60 M24 34 L30 60 M-48 62 L48 62" {...KONTUR} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Heizungsluft" unterzeile="trockene Raumluft">
        {[-54, -18, 18, 54].map((x) => (
          <rect key={x} x={x - 14} y="-6" width="28" height="76" rx="10" {...KONTUR} fill={F.petrol} />
        ))}
        <g fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
          {[-40, 0, 40].map((x) => (
            <path key={x} d={`M${x} -20 q-10 -12 0 -24 q10 -12 0 -24`} />
          ))}
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Alter und Hormone" unterzeile="zum Beispiel Wechseljahre">
        <path d="M-44 -72 L44 -72 M-44 72 L44 72" {...KONTUR} strokeWidth="6" />
        <path d="M-36 -72 C-36 -24 -6 -12 -6 0 C-6 12 -36 24 -36 72 L36 72 C36 24 6 12 6 0 C6 -12 36 -24 36 -72 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-24 66 Q0 36 24 66 Z M-18 -40 L18 -40 L0 -14 Z" fill={F.kupferHell} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Medikamente" unterzeile="manche Tabletten">
        <g transform="rotate(-30)">
          <rect x="-70" y="-24" width="140" height="48" rx="24" {...KONTUR} fill={F.petrolHell} />
          <path d="M0 -24 L0 24" {...KONTUR} />
          <path d="M0 -24 L46 -24 A24 24 0 0 1 46 24 L0 24 Z" fill={F.creme} />
          <rect x="-70" y="-24" width="140" height="48" rx="24" {...KONTUR} />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
