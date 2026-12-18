import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

type Art = 'stirn' | 'augen' | 'laecheln' | 'backen';

/** Kleines Gesicht um (0, 0), etwa 120 breit, für die vier Spiegelübungen. */
function Uebung({ art }: { art: Art }) {
  const augen =
    art === 'augen' ? (
      <path d="M-36 -18 Q-24 -10 -12 -18 M12 -18 Q24 -10 36 -18" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
    ) : (
      <g>
        <ellipse cx="-24" cy="-18" rx="11" ry="8" fill={F.creme} />
        <ellipse cx="24" cy="-18" rx="11" ry="8" fill={F.creme} />
        <circle cx="-24" cy="-18" r="4" fill={F.tief} />
        <circle cx="24" cy="-18" r="4" fill={F.tief} />
      </g>
    );
  return (
    <g>
      <ellipse cx="0" cy="0" rx={art === 'backen' ? 64 : 56} ry="72" {...KONTUR} fill={F.petrol} />
      {art === 'backen' && (
        <g fill={F.petrolHell} stroke={F.kupferHell} strokeWidth="3">
          <circle cx="-36" cy="22" r="17" />
          <circle cx="36" cy="22" r="17" />
        </g>
      )}
      {art === 'stirn' && (
        <path d="M-32 -54 Q0 -62 32 -54 M-30 -44 Q0 -52 30 -44" fill="none" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round" />
      )}
      <path
        d={art === 'stirn' ? 'M-38 -38 Q-24 -46 -12 -38 M12 -38 Q24 -46 38 -38' : 'M-38 -32 Q-24 -38 -12 -32 M12 -32 Q24 -38 38 -32'}
        fill="none"
        stroke={F.linie}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {augen}
      {art === 'laecheln' ? (
        <path d="M-30 24 Q0 50 30 24" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      ) : art === 'backen' ? (
        <circle cx="0" cy="34" r="7" fill="none" stroke={F.linie} strokeWidth="4" />
      ) : (
        <path d="M-22 34 L22 34" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      )}
    </g>
  );
}

/** Gesichtsübungen vor dem Spiegel bei Gesichtslähmung. */
export default function FazialispareseUebungen() {
  return (
    <Zeichnung titel="Vier Gesichtsübungen vor dem Spiegel: Stirn runzeln, Augen schließen, lächeln und die Backen aufblasen, jeweils sanft und mehrmals täglich">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Stirn runzeln" unterzeile="vor dem Spiegel">
        <Uebung art="stirn" />
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Augen schließen" unterzeile="sanft, ohne Kraft">
        <Uebung art="augen" />
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Lächeln" unterzeile="mehrmals täglich">
        <Uebung art="laecheln" />
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Backen aufblasen" unterzeile="Luft kurz halten">
        <Uebung art="backen" />
      </Kachel>
    </Zeichnung>
  );
}
