import { F, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Hemd, Tropfen } from './haut-ausschlag-teile';

/** Hautschonung bei Röschenflechte: lauwarm duschen, nichts Heißes, lockere Baumwolle, leichte Lotion. */
export default function RoeschenflechteSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: kurz und lauwarm duschen; hervorgehoben: nicht heiß baden und keine Sauna; lockere Kleidung aus Baumwolle; eine leichte Lotion statt fetter Salben">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Lauwarm duschen" unterzeile="kurz, dann abtupfen">
        <path d="M-70 -60 L-20 -60 Q10 -60 10 -30" fill="none" stroke={F.linie} strokeWidth="7" strokeLinecap="round" />
        <path d="M-22 -30 L42 -30 L52 -10 L-32 -10 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {[-18, 10, 38].map((x, i) => (
          <g key={x}>
            <Tropfen x={x} y={22 + (i % 2) * 14} r={7} />
            <Tropfen x={x - 6} y={58 - (i % 2) * 10} r={6} />
          </g>
        ))}
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.2} warnung etikett="Nicht heiß" unterzeile="kein Vollbad, keine Sauna">
        <path d="M-52 20 L52 20 L44 58 L-44 58 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {[-28, 0, 28].map((x) => (
          <path key={x} d={`M${x} 4 q-12 -14 0 -28 q12 -14 0 -28`} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
        ))}
        <Verboten r={74} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.9} etikett="Lockere Baumwolle" unterzeile="nichts, was scheuert">
        <Hemd />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.6} etikett="Leichte Lotion" unterzeile="keine fetten Salben">
        <rect x="-30" y="-20" width="60" height="84" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="-10" y="-44" width="20" height="24" fill={F.linie} />
        <path d="M-10 -52 L34 -52 L34 -40" fill="none" stroke={F.linie} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <Tropfen x={34} y={-14} r={8} farbe={F.creme} />
      </Kachel>
    </Zeichnung>
  );
}
