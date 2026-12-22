import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Überblick Urintest: Probe im Becher, Teststreifen nach Minuten, bei Bedarf Urinkultur im
// Labor nach ein bis zwei Tagen. Unten: das Ergebnis zählt zusammen mit den Beschwerden.

const SPALTEN = [130, 360, 590];
const MITTE = 270;

/** Becher mit Urin, Mitte unten bei (x, y). Auch in den anderen Urintest-Zeichnungen benutzt. */
export function Becher({ x, y, voll = 0.5 }: { x: number; y: number; voll?: number }) {
  const h = 130;
  const oben = 58;
  const unten = 44;
  const yf = y - h * voll;
  const bf = unten + (oben - unten) * voll;
  return (
    <g>
      {voll > 0 && (
        <path
          d={`M${x - bf} ${yf} L${x + bf} ${yf} L${x + unten} ${y} L${x - unten} ${y} Z`}
          fill={F.kupferHell}
          opacity="0.85"
        />
      )}
      <path d={`M${x - oben} ${y - h} L${x - unten} ${y} L${x + unten} ${y} L${x + oben} ${y - h}`} {...KONTUR} />
      <path d={`M${x - oben - 6} ${y - h} L${x + oben + 6} ${y - h}`} {...KONTUR} strokeWidth="7" />
    </g>
  );
}

function Streifen({ x }: { x: number }) {
  const farben = [F.kupfer, F.kupferHell, F.petrolHell, F.petrolHell, F.leise, F.petrolHell];
  return (
    <g>
      <rect x={x - 20} y={MITTE - 130} width="40" height="230" rx="6" {...KONTUR} fill={F.creme} />
      {farben.map((farbe, i) => (
        <rect key={i} x={x - 14} y={MITTE - 120 + i * 30} width="28" height="22" rx="3" fill={farbe} />
      ))}
    </g>
  );
}

function Schale({ x }: { x: number }) {
  const punkte: [number, number, number][] = [
    [-40, -30, 9],
    [-10, -52, 7],
    [28, -34, 10],
    [48, 4, 7],
    [-52, 14, 8],
    [-14, 0, 11],
    [18, 30, 8],
    [-30, 46, 7],
    [44, 44, 6],
  ];
  return (
    <g>
      <circle cx={x} cy={MITTE - 15} r="92" {...KONTUR} fill={F.petrolDunkel} />
      <circle cx={x} cy={MITTE - 15} r="78" fill={F.petrol} stroke={F.leise} strokeWidth="2" />
      {punkte.map(([dx, dy, r], i) => (
        <circle key={i} cx={x + dx} cy={MITTE - 15 + dy} r={r} fill={F.kupferHell} />
      ))}
    </g>
  );
}

export default function Urintest() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Ablauf eines Urintests: Zuerst die Urinprobe im Becher, dann der Teststreifen mit Ergebnis nach wenigen Minuten, bei Bedarf eine Urinkultur im Labor nach ein bis zwei Tagen. Das Ergebnis wird immer zusammen mit den Beschwerden beurteilt.">
      <Becher x={a} y={MITTE + 80} />
      <Folge ab={1.2}>
        <Pfeil d={`M${a + 82} ${MITTE} L${b - 50} ${MITTE}`} farbe={F.leise} />
        <Streifen x={b} />
      </Folge>
      <Fluss d={`M${a + 82} ${MITTE} L${b - 50} ${MITTE}`} ab={1.2} />
      <Folge ab={2.6}>
        <Pfeil d={`M${b + 50} ${MITTE} L${c - 112} ${MITTE}`} farbe={F.leise} />
        <Schale x={c} />
      </Folge>
      <Fluss d={`M${b + 50} ${MITTE} L${c - 112} ${MITTE}`} ab={2.6} />

      <Etikett x={a} y={430} anker="middle">
        Urinprobe
      </Etikett>
      <Unterzeile x={a} y={460} anker="middle">
        Mittelstrahl
      </Unterzeile>
      <Folge ab={1.2}>
        <Etikett x={b} y={430} anker="middle">
          Teststreifen
        </Etikett>
        <Unterzeile x={b} y={460} anker="middle">
          wenige Minuten
        </Unterzeile>
      </Folge>
      <Folge ab={2.6}>
        <Etikett x={c} y={430} anker="middle">
          Urinkultur
        </Etikett>
        <Unterzeile x={c} y={460} anker="middle">
          1 bis 2 Tage
        </Unterzeile>
        <Unterzeile x={c} y={486} anker="middle">
          nur bei Bedarf
        </Unterzeile>
      </Folge>

      <path d="M120 560 L600 560" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Etikett x={360} y={612} anker="middle">
        Ergebnis und Beschwerden
      </Etikett>
      <Unterzeile x={360} y={644} anker="middle">
        gehören zusammen
      </Unterzeile>
    </Zeichnung>
  );
}
