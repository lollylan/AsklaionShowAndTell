import { Etikett, F, Folge, Unterzeile } from './bausteine';

// Gemeinsame Teile für die Zeichnungen aus daten/haut-ausschlag.ts (Röschenflechte, Intertrigo,
// Mundrose, Akne inversa). Kein default-Export: Diese Datei ist keine eigene Zeichnung.

/**
 * Schnitt durch eine Hautfalte: zwei Hautwülste, die aneinanderliegen. Die Mitte des Spalts liegt
 * bei x = 0, die Oberkante bei y = 0, das Ganze ist 320 breit und 270 hoch. `wund` färbt die
 * beiden Innenseiten kupfern und setzt Schweißtropfen in den Spalt, `streifen` legt einen
 * Stoffstreifen hinein.
 */
export function Hautfalte({ wund = false, streifen = false }: { wund?: boolean; streifen?: boolean }) {
  const umriss =
    'M-160 270 L-160 64 Q-160 0 -96 0 L-58 0 Q-14 0 -14 46 L-14 196 Q-14 212 0 212 Q14 212 14 196 L14 46 Q14 0 58 0 L96 0 Q160 0 160 64 L160 270 Z';
  return (
    <g>
      <path d={umriss} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* tiefere Schicht */}
      <path d="M-158 150 Q-90 132 -40 170 Q0 236 40 170 Q90 132 158 150 L158 268 L-158 268 Z" fill={F.petrolDunkel} />
      <path d="M-160 270 L160 270" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {wund && (
        <g fill="none" stroke={F.kupfer} strokeWidth="11" strokeLinecap="round">
          <path d="M-20 40 L-20 192 Q-18 214 0 218" />
          <path d="M20 40 L20 192 Q18 214 0 218" />
        </g>
      )}
      {wund && (
        <g fill={F.leise}>
          {[
            [-3, 70],
            [4, 112],
            [-4, 152],
            [2, 190],
          ].map(([x, y]) => (
            <path key={y} d={`M${x} ${y - 11} Q${x + 8} ${y + 2} ${x} ${y + 7} Q${x - 8} ${y + 2} ${x} ${y - 11} Z`} />
          ))}
        </g>
      )}
      {streifen && (
        <g>
          <path
            d="M-66 -22 Q-9 -30 -9 20 L-9 190 Q-9 204 0 204 Q9 204 9 190 L9 20 Q9 -30 66 -22"
            fill="none"
            stroke={F.creme}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-66 -22 Q-9 -30 -9 20 L-9 190 Q-9 204 0 204 Q9 204 9 190 L9 20 Q9 -30 66 -22"
            fill="none"
            stroke={F.leise}
            strokeWidth="2"
            strokeDasharray="3 7"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
}

export interface Stufe {
  titel: string;
  unter: string;
  /** Kupfern hervorgehoben. */
  wichtig?: boolean;
}

/**
 * Bis zu vier Behandlungsstufen untereinander, jede etwas weiter eingerückt (wie eine Treppe),
 * mit Nummer. Sie erscheinen nacheinander. Die Liste beginnt bei y = `oben`.
 */
export function Stufenliste({ stufen, oben = 60 }: { stufen: Stufe[]; oben?: number }) {
  const hoehe = 112;
  const abstand = 22;
  return (
    <g>
      {stufen.map((stufe, i) => {
        const x = 50 + i * 26;
        const y = oben + i * (hoehe + abstand);
        return (
          <Folge key={stufe.titel} ab={0.5 + i * 0.9}>
            <rect
              x={x}
              y={y}
              width={670 - x}
              height={hoehe}
              rx="20"
              fill={F.petrolDunkel}
              stroke={stufe.wichtig ? F.kupfer : F.leise}
              strokeWidth={stufe.wichtig ? 4 : 2}
            />
            <circle cx={x + 56} cy={y + hoehe / 2} r="30" fill={stufe.wichtig ? F.kupfer : F.petrolHell} />
            <Etikett x={x + 56} y={y + hoehe / 2 + 9} anker="middle">
              {i + 1}
            </Etikett>
            <Etikett x={x + 106} y={y + 50} farbe={stufe.wichtig ? F.kupferHell : F.linie}>
              {stufe.titel}
            </Etikett>
            <Unterzeile x={x + 106} y={y + 84}>
              {stufe.unter}
            </Unterzeile>
          </Folge>
        );
      })}
    </g>
  );
}

/** Lockeres T-Shirt, um (0, 0), etwa 150 breit und 120 hoch. */
export function Hemd() {
  return (
    <path
      d="M-30 -58 Q0 -38 30 -58 L76 -34 L58 2 L40 -8 L40 60 L-40 60 L-40 -8 L-58 2 L-76 -34 Z"
      fill={F.petrolHell}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Tropfen mit der Spitze nach oben, Mitte des Bauchs bei (x, y). */
export function Tropfen({ x, y, r = 10, farbe = F.leise }: { x: number; y: number; r?: number; farbe?: string }) {
  return (
    <path
      d={`M${x} ${y - r * 1.9} C${x + r * 0.4} ${y - r} ${x + r} ${y - r * 0.4} ${x + r} ${y} A${r} ${r} 0 0 1 ${x - r} ${y} C${x - r} ${y - r * 0.4} ${x - r * 0.4} ${y - r} ${x} ${y - r * 1.9} Z`}
      fill={farbe}
    />
  );
}
