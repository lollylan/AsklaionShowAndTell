import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Ursachen unruhiger Beine; der Eisenmangel als häufiger, gut behandelbarer Grund ist hervorgehoben. */
export default function RestlessLegsUrsachen() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben Eisenmangel, häufig und gut behandelbar; oft liegt es in der Familie; Nierenschwäche oder Schwangerschaft; manche Medikamente verstärken die Beschwerden">
      {/* Eisenmangel: halb leerer Tropfen */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Eisenmangel" unterzeile="häufig, gut behandelbar">
        <defs>
          <clipPath id="restless-legs-ursachen-tropfen">
            <path d="M0 -72 C0 -72 -54 -6 -54 26 A54 54 0 0 0 54 26 C54 -6 0 -72 0 -72 Z" />
          </clipPath>
        </defs>
        <rect x="-60" y="30" width="120" height="60" fill={F.kupfer} clipPath="url(#restless-legs-ursachen-tropfen)" />
        <path d="M0 -72 C0 -72 -54 -6 -54 26 A54 54 0 0 0 54 26 C54 -6 0 -72 0 -72 Z" {...KONTUR} />
      </Kachel>

      {/* Familie: drei Menschen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="In der Familie" unterzeile="oft vererbt">
        {[
          [-64, 0.85],
          [0, 1],
          [64, 0.85],
        ].map(([x, s]) => (
          <g key={x} transform={`translate(${x} 0) scale(${s})`}>
            <circle cx="0" cy="-34" r="22" {...KONTUR} fill={F.creme} />
            <path d="M-34 56 C-34 10 -20 -6 0 -6 C20 -6 34 10 34 56 Z" {...KONTUR} fill={x === 0 ? F.petrolHell : F.petrol} />
          </g>
        ))}
      </Kachel>

      {/* Niere */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Nierenschwäche" unterzeile="oder Schwangerschaft">
        <path
          d="M10 -66 C-40 -70 -70 -30 -66 10 C-62 52 -28 72 6 64 C30 58 34 36 22 22 C10 8 10 -10 22 -24 C36 -40 40 -62 10 -66 Z"
          {...KONTUR}
          fill={F.petrolHell}
        />
        <path d="M24 0 L60 0" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      </Kachel>

      {/* Medikamente: Tablettenblister */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Medikamente" unterzeile="manche verstärken es">
        <rect x="-76" y="-50" width="152" height="100" rx="14" {...KONTUR} fill={F.petrol} />
        {[-44, 0, 44].map((x) =>
          [-22, 22].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="15" fill={F.creme} stroke={F.linie} strokeWidth="3" />),
        )}
      </Kachel>
    </Zeichnung>
  );
}
