import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Autoinjektor, Wespe } from './seele-weitere-teile';

/** Stiche vermeiden; das Notfallset immer dabeizuhaben ist hervorgehoben. */
export default function InsektenstichAllergieVorbeugung() {
  return (
    <Zeichnung titel="Vier Kacheln: Schuhe tragen, nicht barfuß über Wiesen; Getränke abdecken und mit Strohhalm trinken; ruhig bleiben, nicht nach Wespen schlagen; hervorgehoben: das Notfallset immer dabei">
      {/* Schuhe: Sandale mit Klee */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Schuhe tragen" unterzeile="nicht barfuß">
        <path d="M-80 30 L-80 -10 Q-80 -24 -66 -24 L-30 -24 Q-14 0 20 4 L64 12 Q86 16 86 36 L86 44 L-80 44 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-80 44 L86 44 L86 54 Q86 60 78 60 L-74 60 Q-80 60 -80 54 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {[
          [-6, -60],
          [10, -60],
          [2, -74],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x + 50} cy={y} r="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        ))}
        <path d="M52 -54 L56 -30" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      </Kachel>

      {/* Getränk mit Deckel und Strohhalm */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Getränke abdecken" unterzeile="mit Strohhalm trinken">
        <path d="M-40 -40 L40 -40 L30 66 L-30 66 Z" {...KONTUR} fill={F.petrolHell} />
        <rect x="-48" y="-52" width="96" height="14" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M8 -52 L22 -88 L46 -88" fill="none" stroke={F.kupferHell} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      {/* ruhig bleiben: Wespe, flache Hand ruhig */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="ruhig bleiben" unterzeile="nicht schlagen">
        <g transform="translate(-50 -30)">
          <Wespe />
        </g>
        <path d="M-90 30 Q-70 10 -50 24 Q-30 38 -14 18" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="4 8" />
        <g transform="translate(46 12)">
          <rect x="-22" y="-46" width="44" height="40" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <path d="M-8 -46 L-8 -6 M8 -46 L8 -6 M-22 -26 L22 -26" stroke={F.linie} strokeWidth="2" />
          <path d="M0 -6 L0 44" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
          <Verboten r={58} />
        </g>
      </Kachel>

      {/* Notfallset */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Notfallset" unterzeile="immer dabei">
        <g transform="rotate(-20) translate(6 0)">
          <Autoinjektor />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
