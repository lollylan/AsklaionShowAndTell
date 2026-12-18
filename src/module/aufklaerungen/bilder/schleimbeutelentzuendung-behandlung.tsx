import { F, KONTUR, Zeichnung } from './bausteine';
import { Spritze } from './hand-herz-teile';
import { Kachel } from './kacheln-teile';

/** Behandlung der Schleimbeutelentzündung in vier Schritten. */
export default function SchleimbeutelentzuendungBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: Druck wegnehmen und schonen, etwa mit einem Polster; kühlen gegen Schmerz und Schwellung; Entzündungshemmer als Tablette oder Gel; bei starker Schwellung eine Punktion, bei der die Flüssigkeit abgelassen wird">
      {/* weiches Polster */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Druck weg" unterzeile="schonen, polstern">
        <path d="M-84 0 Q-84 -40 -44 -40 L44 -40 Q84 -40 84 0 Q84 40 44 40 L-44 40 Q-84 40 -84 0 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M-50 -10 Q0 10 50 -10" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <path d="M-60 -76 V-52 M0 -84 V-52 M60 -76 V-52" stroke={F.leise} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      {/* Kühlkissen mit Schneeflocke */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="kühlen" unterzeile="lindert Schmerz">
        <rect x="-76" y="-54" width="152" height="112" rx="24" {...KONTUR} fill={F.petrol} />
        <g stroke={F.linie} strokeWidth="5" strokeLinecap="round">
          <line x1="0" y1="-32" x2="0" y2="36" />
          <line x1="-30" y1="-15" x2="30" y2="19" />
          <line x1="-30" y1="19" x2="30" y2="-15" />
        </g>
      </Kachel>

      {/* Tablette und Geltube */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Tabletten, Gel" unterzeile="gegen die Entzündung">
        <g transform="translate(-44 0) rotate(-30)">
          <rect x="-40" y="-18" width="80" height="36" rx="18" {...KONTUR} fill={F.creme} />
          <line x1="0" y1="-18" x2="0" y2="18" stroke={F.petrol} strokeWidth="3" />
        </g>
        <path d="M18 -40 L84 -40 Q92 -40 92 -32 L92 32 Q92 40 84 40 L18 40 L10 32 L10 -32 Z" {...KONTUR} fill={F.petrolHell} />
        <rect x="36" y="40" width="32" height="20" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      {/* Punktion */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Punktion" unterzeile="Flüssigkeit ablassen">
        <g transform="rotate(-20)">
          <Spritze />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
