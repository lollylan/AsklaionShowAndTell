import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const TAGE = ['Do', 'Fr', 'Sa', 'So', 'Mo', 'Di'];
const X0 = 48;
const SCHRITT = 106;
const BREITE = 92;

/** Kalenderstreifen Donnerstag bis Dienstag: letzter Tag am Freitag, Verlängerung spätestens am Montag. */
export default function KrankengeldLuecke() {
  return (
    <Zeichnung titel="Kalender von Donnerstag bis Dienstag: Die Krankschreibung endet am Freitag. Samstag und Sonntag zählen nicht, die Verlängerung muss spätestens am Montag ausgestellt sein, am Dienstag wäre es zu spät">
      <Etikett x={X0} y={110}>
        Letzter Tag
      </Etikett>
      <Zeiger von={[X0 + SCHRITT + 46, 124]} nach={[X0 + SCHRITT + 46, 196]} />
      <Etikett x={X0 + 4 * SCHRITT + 46} y={110} anker="middle" farbe={F.kupferHell}>
        Spätestens jetzt
      </Etikett>
      <Zeiger von={[X0 + 4 * SCHRITT + 46, 124]} nach={[X0 + 4 * SCHRITT + 46, 196]} />

      {TAGE.map((tag, i) => {
        const x = X0 + i * SCHRITT;
        const fuellung = i < 2 ? F.petrol : i < 4 ? F.tief : i === 4 ? F.kupfer : F.petrolDunkel;
        return (
          <g key={tag}>
            <rect
              x={x}
              y={210}
              width={BREITE}
              height={110}
              rx="12"
              fill={fuellung}
              stroke={i < 4 || i === 4 ? F.linie : F.leise}
              strokeWidth="4"
              strokeDasharray={i === 2 || i === 3 ? '9 8' : undefined}
            />
            <Etikett x={x + BREITE / 2} y={252} anker="middle">
              {tag}
            </Etikett>
          </g>
        );
      })}

      {/* Häkchen am Montag, Kreuz am Dienstag */}
      <Folge ab={1.2}>
        <path
          d={`M${X0 + 4 * SCHRITT + 26} 288 l14 14 l28 -30`}
          fill="none"
          stroke={F.linie}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Folge>
      <Folge ab={2.4}>
        <path
          d={`M${X0 + 5 * SCHRITT + 30} 272 l32 32 m0 -32 l-32 32`}
          fill="none"
          stroke={F.kupferHell}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <Unterzeile x={X0 + 5 * SCHRITT + 46} y={356} anker="middle" farbe={F.kupferHell}>
          zu spät
        </Unterzeile>
      </Folge>
      <Unterzeile x={X0 + 2 * SCHRITT + 99} y={356} anker="middle">
        zählt nicht mit
      </Unterzeile>

      {/* Zwei Krankschreibungen, das Wochenende dazwischen ist keine Lücke */}
      <rect x={X0} y={430} width={SCHRITT + BREITE} height={46} rx="23" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <line
        x1={X0 + SCHRITT + BREITE + 12}
        y1={453}
        x2={X0 + 4 * SCHRITT - 12}
        y2={453}
        stroke={F.leise}
        strokeWidth="4"
        strokeDasharray="4 12"
        strokeLinecap="round"
      />
      <Folge ab={1.2}>
        <rect
          x={X0 + 4 * SCHRITT}
          y={430}
          width={SCHRITT + BREITE}
          height={46}
          rx="23"
          fill={F.kupfer}
          stroke={F.linie}
          strokeWidth="4"
        />
      </Folge>
      <Unterzeile x={X0} y={512}>
        Krankschreibung
      </Unterzeile>
      <Unterzeile x={X0 + 5 * SCHRITT + BREITE} y={512} anker="end" farbe={F.kupferHell}>
        Verlängerung
      </Unterzeile>

      <Etikett x={X0} y={600}>
        Wochenende dazwischen: keine Lücke
      </Etikett>
      <Unterzeile x={X0} y={634}>
        Sicherer: schon am letzten Tag kommen
      </Unterzeile>
    </Zeichnung>
  );
}
