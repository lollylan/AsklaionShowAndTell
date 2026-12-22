import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Rücken mit vielen Muttermalen, die sich ähnlich sehen, und einem „hässlichen Entlein“: größer,
// dunkler, unregelmäßig. In Bewegung erscheint zuletzt der Kreis um den auffälligen Fleck.

const RUECKEN =
  'M236 150 Q360 118 484 150 Q520 160 516 204 L494 500 Q490 560 440 560 L280 560 Q230 560 226 500 L204 204 Q200 160 236 150 Z';
const AEHNLICH: [number, number, number][] = [
  [270, 220, 8], [330, 196, 7], [420, 214, 9], [466, 262, 7], [300, 300, 9],
  [372, 276, 7], [258, 372, 7], [330, 400, 8], [400, 470, 8], [292, 490, 7], [456, 500, 7],
];
const ENTLEIN: [number, number] = [432, 372];

/** Unregelmäßige, weich gerundete Form um (cx, cy). */
function fleck(cx: number, cy: number, radius: (w: number) => number, schritte = 36): string {
  const p = Array.from({ length: schritte }, (_, i) => {
    const w = (i / schritte) * Math.PI * 2;
    const r = radius(w);
    return [cx + Math.cos(w) * r, cy + Math.sin(w) * r];
  });
  const mitte = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mitte(p[schritte - 1], p[0]);
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < schritte; i++) {
    const m = mitte(p[i], p[(i + 1) % schritte]);
    d += ` Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

export default function MuttermaleVergleich() {
  const [ex, ey] = ENTLEIN;
  return (
    <Zeichnung titel="Ein Rücken mit vielen kleinen, runden Muttermalen, die sich untereinander ähnlich sehen. Ein Fleck fällt aus der Reihe: Er ist größer, dunkler und unregelmäßig geformt. Dieses sogenannte hässliche Entlein sollte ärztlich angesehen werden.">
      {/* Hals und Rücken */}
      <path d="M318 132 L318 84 Q360 70 402 84 L402 132" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={RUECKEN} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M360 170 L360 540" stroke={F.petrolHell} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 12" />

      {AEHNLICH.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupferHell} />
      ))}

      {/* das hässliche Entlein */}
      <path d={fleck(ex, ey, (w) => 20 + 7 * Math.cos(w + 0.6) + 4 * Math.sin(3 * w))} fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
      <path d={fleck(ex + 5, ey - 3, (w) => 8 + 2 * Math.sin(2 * w))} fill={F.tief} />
      <Folge ab={1.6} von={0}>
        <circle cx={ex} cy={ey} r="44" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeDasharray="8 8" />
      </Folge>

      <Etikett x={30} y={300}>
        ähnlich
      </Etikett>
      <Unterzeile x={30} y={330}>
        klein, rund,
      </Unterzeile>
      <Unterzeile x={30} y={356}>
        gleichmäßig
      </Unterzeile>
      <Zeiger von={[136, 292]} nach={[290, 300]} />

      <Etikett x={690} y={300} anker="end" farbe={F.kupferHell}>
        ganz anders
      </Etikett>
      <Unterzeile x={690} y={330} anker="end">
        größer, dunkler,
      </Unterzeile>
      <Unterzeile x={690} y={356} anker="end">
        ungleichmäßig
      </Unterzeile>
      <Zeiger von={[560, 366]} nach={[480, 372]} />

      <Etikett x={360} y={630} anker="middle" farbe={F.kupferHell}>
        Der Fleck, der aus der Reihe fällt
      </Etikett>
      <Unterzeile x={360} y={664} anker="middle">
        und jeder Fleck, der sich verändert: bitte zeigen
      </Unterzeile>
    </Zeichnung>
  );
}
