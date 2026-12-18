import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Kindergesicht von vorn, um (0, 0); `wangen` färbt die Wangen, `flecken` setzt Masernflecken. */
function Gesicht({ wangen = false, flecken = false }: { wangen?: boolean; flecken?: boolean }) {
  return (
    <g>
      <ellipse cx="-62" cy="0" rx="10" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="62" cy="0" rx="10" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="0" cy="0" rx="58" ry="66" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path
        d="M-56 -18 Q-54 -70 0 -68 Q54 -70 56 -18 Q40 -44 0 -46 Q-40 -44 -56 -18 Z"
        fill={F.petrolHell}
        stroke={F.linie}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {wangen && (
        <g fill={F.kupfer} opacity="0.85">
          <ellipse cx="-30" cy="14" rx="20" ry="16" />
          <ellipse cx="30" cy="14" rx="20" ry="16" />
        </g>
      )}
      <circle cx="-20" cy="-6" r="5" fill={F.tief} />
      <circle cx="20" cy="-6" r="5" fill={F.tief} />
      <path d="M-14 34 Q0 42 14 34" {...KONTUR} stroke={F.tief} strokeWidth={3} />
      {flecken && (
        <g fill={F.kupfer}>
          {[
            [-46, 24, 7],
            [-40, 44, 6],
            [46, 24, 7],
            [40, 44, 6],
            [-14, 52, 5],
            [16, 54, 6],
            [-34, -30, 5],
            [36, -28, 6],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      )}
    </g>
  );
}

/** Überblick: vier Kinderkrankheiten mit Ausschlag als Kacheln, Masern hervorgehoben. */
export default function Kinderkrankheiten() {
  return (
    <Zeichnung titel="Vier Kacheln: Hand-Fuß-Mund-Krankheit mit Flecken auf der Handfläche, Ringelröteln mit roten Wangen, Windpocken mit juckenden Bläschen in allen Stufen und Masern mit Flecken im Gesicht; gegen Masern und Windpocken schützt eine Impfung">
      <Kachel spalte={0} zeile={0} ab={0.2} etikett="Hand-Fuß-Mund" unterzeile="Hände, Füße, Mund">
        <g transform="translate(0 6)">
          <g fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round">
            {[
              [-40, -52],
              [-20, -64],
              [0, -62],
              [20, -50],
            ].map(([fx, fy]) => (
              <rect key={fx} x={fx} y={fy} width="18" height={20 - fy} rx="9" />
            ))}
            <rect x="-48" y="-30" width="18" height="52" rx="9" transform="rotate(-38 -39 22)" />
            <rect x="-42" y="-6" width="82" height="66" rx="24" />
          </g>
          <g fill={F.kupfer}>
            {[
              [-20, 14],
              [10, 6],
              [22, 34],
              [-8, 40],
              [-12, -28],
              [8, -36],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />
            ))}
          </g>
        </g>
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={0.8} etikett="Ringelröteln" unterzeile="knallrote Wangen">
        <Gesicht wangen />
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={1.4} etikett="Windpocken" unterzeile="juckende Bläschen">
        <g>
          <circle cx="-48" cy="-6" r="14" fill={F.kupfer} />
          <circle cx="0" cy="-12" r="20" fill={F.creme} stroke={F.kupfer} strokeWidth="5" />
          <ellipse cx="50" cy="-4" rx="18" ry="13" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="4" />
          <circle cx="-26" cy="40" r="16" fill={F.creme} stroke={F.kupfer} strokeWidth="5" />
          <circle cx="26" cy="38" r="11" fill={F.kupfer} />
          <ellipse cx="0" cy="-60" rx="13" ry="9" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="4" />
        </g>
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={2} warnung etikett="Masern" unterzeile="Impfung schützt">
        <Gesicht flecken />
      </Kachel>
    </Zeichnung>
  );
}
