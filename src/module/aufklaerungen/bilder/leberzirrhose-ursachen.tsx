import { F, Zeichnung } from './bausteine';
import { Glas, LEBER } from './after-leber-teile';
import { Kachel } from './kacheln-teile';

const STACHELN = [0, 45, 90, 135, 180, 225, 270, 315];

/** Die häufigsten Ursachen einer Leberzirrhose in vier Kacheln. */
export default function LeberzirrhoseUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln mit den Ursachen einer Leberzirrhose: Alkohol über viele Jahre; Fettleber bei Übergewicht und Diabetes; Hepatitis B oder C durch Viren; seltenere Ursachen, die gezielt gesucht werden">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Alkohol" unterzeile="über viele Jahre">
        <g transform="scale(1.6)">
          <Glas />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.2} etikett="Fettleber" unterzeile="Übergewicht, Diabetes">
        <g transform="scale(0.55)">
          <path d={LEBER} fill={F.petrol} stroke={F.linie} strokeWidth="7" strokeLinejoin="round" />
          {[
            [-100, -30, 18],
            [-56, -52, 14],
            [-20, -16, 20],
            [30, -50, 15],
            [84, -44, 13],
            [-96, 34, 15],
            [-50, 22, 16],
            [10, 14, 13],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupferHell} stroke={F.kupfer} strokeWidth="4" />
          ))}
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.9} etikett="Hepatitis B oder C" unterzeile="Viren">
        {STACHELN.map((w) => (
          <g key={w} transform={`rotate(${w})`}>
            <line x1="0" y1="-38" x2="0" y2="-58" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
            <circle cx="0" cy="-62" r="7" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
          </g>
        ))}
        <circle cx="0" cy="0" r="38" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.6} etikett="Seltenere Ursachen" unterzeile="suchen wir gezielt">
        <circle cx="-10" cy="-12" r="40" fill={F.petrol} stroke={F.linie} strokeWidth="6" />
        <line x1="20" y1="18" x2="56" y2="54" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
