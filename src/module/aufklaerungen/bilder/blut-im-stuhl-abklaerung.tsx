import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Abklärung in vier Schritten: Gespräch, Untersuchung, Blutbild, Darmspiegelung.

const X = 120;
const REIHEN = [112, 276, 440, 604];

function Kreis({ y, wichtig = false }: { y: number; wichtig?: boolean }) {
  return (
    <circle cx={X} cy={y} r="58" fill={F.petrolDunkel} stroke={wichtig ? F.kupferHell : F.linie} strokeWidth="4" />
  );
}

export default function BlutImStuhlAbklaerung() {
  const [a, b, c, d] = REIHEN;
  return (
    <Zeichnung titel="Vier Schritte der Abklärung von Blut im Stuhl untereinander: Gespräch, Untersuchung von After und Enddarm, Blutbild und als wichtigste Untersuchung die Darmspiegelung.">
      <Folge ab={0.3}>
        <Kreis y={a} />
        <path d={`M${X - 34} ${a - 30} h68 a8 8 0 0 1 8 8 v32 a8 8 0 0 1 -8 8 h-38 l-18 18 v-18 h-12 a8 8 0 0 1 -8 -8 v-32 a8 8 0 0 1 8 -8 Z`} {...KONTUR} fill={F.petrolHell} />
        <path d={`M${X - 22} ${a - 12} h44 M${X - 22} ${a + 2} h30`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={216} y={a - 4}>
          Gespräch
        </Etikett>
        <Unterzeile x={216} y={a + 30}>
          Farbe, Menge, Schmerzen
        </Unterzeile>
      </Folge>
      <Pfeil d={`M${X} ${a + 66} L${X} ${b - 70}`} farbe={F.leise} />

      <Folge ab={1.4}>
        <Kreis y={b} />
        <circle cx={X - 6} cy={b - 6} r="22" {...KONTUR} fill={F.petrolHell} />
        <path d={`M${X + 10} ${b + 10} L${X + 30} ${b + 30}`} stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        <Etikett x={216} y={b - 4}>
          Untersuchung
        </Etikett>
        <Unterzeile x={216} y={b + 30}>
          After und Enddarm
        </Unterzeile>
      </Folge>
      <Pfeil d={`M${X} ${b + 66} L${X} ${c - 70}`} farbe={F.leise} />

      <Folge ab={2.5}>
        <Kreis y={c} />
        <path d={`M${X - 13} ${c - 30} v50 a13 13 0 0 0 26 0 v-50 Z`} {...KONTUR} fill={F.creme} />
        <path d={`M${X - 13} ${c - 4} v24 a13 13 0 0 0 26 0 v-24 Z`} fill={F.kupfer} />
        <path d={`M${X - 13} ${c - 30} v50 a13 13 0 0 0 26 0 v-50`} {...KONTUR} />
        <rect x={X - 18} y={c - 40} width="36" height="12" rx="4" fill={F.leise} stroke={F.linie} strokeWidth="3" />
        <Etikett x={216} y={c - 4}>
          Blutbild
        </Etikett>
        <Unterzeile x={216} y={c + 30}>
          Blut verloren?
        </Unterzeile>
      </Folge>
      <Pfeil d={`M${X} ${c + 66} L${X} ${d - 70}`} farbe={F.leise} />

      <Folge ab={3.6}>
        <Kreis y={d} wichtig />
        <path
          d={`M${X - 34} ${d + 22} C${X - 34} ${d - 40} ${X + 30} ${d - 40} ${X + 30} ${d - 4} C${X + 30} ${d + 22} ${X - 6} ${d + 22} ${X - 6} ${d - 2}`}
          fill="none"
          stroke={F.kupferHell}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <circle cx={X - 6} cy={d - 4} r="7" fill={F.creme} />
        <Etikett x={216} y={d - 4} farbe={F.kupferHell}>
          Darmspiegelung
        </Etikett>
        <Unterzeile x={216} y={d + 30}>
          findet die Quelle
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
