import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Rücken von hinten: zuerst der große Mutterfleck, dann die vielen kleinen ovalen Flecken, die
// schräg von der Wirbelsäule nach außen unten liegen (Tannenbaum-Muster). In Bewegung erscheint
// erst der Mutterfleck, dann zeichnen sich die „Zweige“, zuletzt kommen die Flecken reihenweise.

const MITTE = 360;
const REIHEN = [230, 285, 340, 395, 450, 505, 560];
const MUTTER: [number, number] = [262, 318];

interface Fleck {
  x: number;
  y: number;
  seite: -1 | 1;
  reihe: number;
  gross: number;
}

const FLECKEN: Fleck[] = [];
REIHEN.forEach((y0, reihe) => {
  for (const seite of [-1, 1] as const) {
    for (let k = 1; k <= 3; k++) {
      const x = MITTE + seite * (36 * k + ((reihe + k) % 2) * 6);
      const y = y0 + 15 * k;
      if (Math.abs(x - MITTE) > 128 && y > 420) continue;
      if (Math.hypot(x - MUTTER[0], y - MUTTER[1]) < 62) continue;
      FLECKEN.push({ x, y, seite, reihe, gross: 13 + ((reihe * 3 + k * 5) % 4) });
    }
  }
});

export default function Roeschenflechte() {
  return (
    <Zeichnung titel="Rücken von hinten: ein großer ovaler Mutterfleck und viele kleinere ovale Flecken, die schräg von der Wirbelsäule nach außen unten liegen wie die Zweige eines Tannenbaums">
      {/* Kopf und Rumpf */}
      <ellipse cx={MITTE} cy="125" rx="42" ry="48" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path
        d="M312 166 L312 196 C270 206 215 214 196 242 C186 268 200 318 214 358 C224 428 226 508 218 630 L502 630 C494 508 496 428 506 358 C520 318 534 268 524 242 C505 214 450 206 408 196 L408 166 Z"
        fill={F.petrol}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d={`M${MITTE} 205 L${MITTE} 620`} stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" strokeLinecap="round" />

      {/* Zweige des Tannenbaums */}
      {REIHEN.map((y, i) => (
        <g key={y} opacity="0.55">
          <Wachsen d={`M${MITTE - 12} ${y + 4} L${MITTE - 132} ${y + 54}`} farbe={F.leise} breite={2} dauer={0.7} ab={1.6 + i * 0.25} />
          <Wachsen d={`M${MITTE + 12} ${y + 4} L${MITTE + 132} ${y + 54}`} farbe={F.leise} breite={2} dauer={0.7} ab={1.6 + i * 0.25} />
        </g>
      ))}

      {/* kleine Flecken */}
      {REIHEN.map((_, reihe) => (
        <Folge key={reihe} ab={2.6 + reihe * 0.45} von={0}>
          {FLECKEN.filter((f) => f.reihe === reihe).map((f) => (
            <ellipse
              key={`${f.x}-${f.y}`}
              cx={f.x}
              cy={f.y}
              rx={f.gross}
              ry={f.gross * 0.55}
              transform={`rotate(${f.seite * 23} ${f.x} ${f.y})`}
              fill={F.kupfer}
            />
          ))}
        </Folge>
      ))}

      {/* Mutterfleck mit schuppendem Rand */}
      <Folge ab={0.4} von={0}>
        <g transform={`rotate(-23 ${MUTTER[0]} ${MUTTER[1]})`}>
          <ellipse cx={MUTTER[0]} cy={MUTTER[1]} rx="42" ry="26" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="5" strokeDasharray="7 5" />
          <ellipse cx={MUTTER[0]} cy={MUTTER[1]} rx="24" ry="13" fill={F.kupferHell} opacity="0.55" />
        </g>
      </Folge>

      <Etikett x={40} y={56}>
        Mutterfleck
      </Etikett>
      <Unterzeile x={40} y={86}>
        kommt zuerst
      </Unterzeile>
      <Zeiger von={[120, 98]} nach={[240, 300]} />

      <Etikett x={680} y={56} anker="end">
        Kleine ovale Flecken
      </Etikett>
      <Unterzeile x={680} y={86} anker="end">
        1 bis 2 Wochen später
      </Unterzeile>
      <Zeiger von={[600, 98]} nach={[474, 275]} />

      <Etikett x={360} y={672} anker="middle" farbe={F.kupferHell}>
        Schräg wie Tannenzweige
      </Etikett>
      <Unterzeile x={360} y={702} anker="middle">
        Gesicht, Hände und Füße bleiben meist frei
      </Unterzeile>
    </Zeichnung>
  );
}
