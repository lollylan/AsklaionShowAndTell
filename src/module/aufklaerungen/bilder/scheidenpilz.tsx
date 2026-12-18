import { Etikett, F, Folge, Zeichnung } from './bausteine';
import { Verboten } from './kacheln-teile';

const LINKS = 165;
const RECHTS = 555;
const ZEILEN = [220, 400, 580];

/** Zickzacklinie um (x, y), 120 breit. */
function zickzack(x: number, y: number) {
  const punkte = Array.from({ length: 7 }, (_, i) => `${x - 60 + i * 20} ${y + (i % 2 ? -12 : 12)}`);
  return `M${punkte.join(' L')}`;
}

/** Duftwellen um (x, y). */
function Wellen({ x, y, farbe }: { x: number; y: number; farbe: string }) {
  return (
    <g fill="none" stroke={farbe} strokeWidth="5" strokeLinecap="round">
      {[-26, 0, 26].map((dx) => (
        <path key={dx} d={`M${x + dx} ${y + 34} Q${x + dx - 12} ${y + 18} ${x + dx} ${y + 2} Q${x + dx + 12} ${y - 14} ${x + dx} ${y - 30}`} />
      ))}
    </g>
  );
}

/** Vergleich Scheidenpilz und bakterielle Vaginose: Jucken, Ausfluss, Geruch. */
export default function Scheidenpilz() {
  return (
    <Zeichnung titel="Vergleich in drei Zeilen. Links Scheidenpilz, rechts bakterielle Vaginose. Jucken: beim Pilz stark, bei der Vaginose wenig. Ausfluss: beim Pilz weiß und krümelig, bei der Vaginose dünnflüssig und grau-weiß. Geruch: beim Pilz keiner, bei der Vaginose fischig">
      <Etikett x={LINKS} y={96} anker="middle" farbe={F.kupferHell}>
        Scheidenpilz
      </Etikett>
      <Etikett x={RECHTS} y={96} anker="middle" farbe={F.kupferHell}>
        Vaginose
      </Etikett>

      {ZEILEN.map((y) => (
        <rect key={y} x="40" y={y - 75} width="640" height="150" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      ))}

      {/* Jucken */}
      <Etikett x={360} y={ZEILEN[0] + 9} anker="middle">
        Jucken
      </Etikett>
      <Folge ab={0.6}>
        <g fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path d={zickzack(LINKS, ZEILEN[0] - 36)} />
          <path d={zickzack(LINKS, ZEILEN[0])} />
          <path d={zickzack(LINKS, ZEILEN[0] + 36)} />
        </g>
        <path d={zickzack(RECHTS, ZEILEN[0])} fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Folge>

      {/* Ausfluss */}
      <Etikett x={360} y={ZEILEN[1] + 9} anker="middle">
        Ausfluss
      </Etikett>
      <Folge ab={1.6}>
        {/* weißlich-krümelig */}
        {[
          [-40, -14, 22],
          [-6, -26, 18],
          [26, -10, 24],
          [-24, 20, 20],
          [14, 24, 17],
          [46, 22, 13],
          [-56, 18, 12],
        ].map(([dx, dy, r]) => (
          <circle key={`${dx}-${dy}`} cx={LINKS + dx} cy={ZEILEN[1] + dy} r={r} fill={F.creme} stroke={F.leise} strokeWidth="2" />
        ))}
        {/* dünnflüssig, grau-weiß: Tropfen und Pfütze */}
        <path
          d={`M${RECHTS} ${ZEILEN[1] - 54} C${RECHTS} ${ZEILEN[1] - 54} ${RECHTS - 22} ${ZEILEN[1] - 22} ${RECHTS - 22} ${ZEILEN[1] - 8} A22 22 0 0 0 ${RECHTS + 22} ${ZEILEN[1] - 8} C${RECHTS + 22} ${ZEILEN[1] - 22} ${RECHTS} ${ZEILEN[1] - 54} ${RECHTS} ${ZEILEN[1] - 54} Z`}
          fill="#c9d3d5"
          stroke={F.linie}
          strokeWidth="3"
        />
        <ellipse cx={RECHTS} cy={ZEILEN[1] + 40} rx="78" ry="16" fill="#c9d3d5" opacity="0.85" />
      </Folge>

      {/* Geruch */}
      <Etikett x={360} y={ZEILEN[2] + 9} anker="middle">
        Geruch
      </Etikett>
      <Folge ab={2.6}>
        <g transform={`translate(${LINKS} ${ZEILEN[2]})`}>
          <Wellen x={0} y={0} farbe={F.leise} />
          <Verboten r={56} />
        </g>
        {/* Fisch mit Duftwellen */}
        <g transform={`translate(${RECHTS - 20} ${ZEILEN[2] + 12})`}>
          <path d="M-60 0 Q-20 -36 30 0 Q-20 36 -60 0 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
          <path d="M30 0 L58 -22 L58 22 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="-38" cy="-6" r="4" fill={F.tief} />
        </g>
        <Wellen x={RECHTS + 70} y={ZEILEN[2] - 14} farbe={F.kupfer} />
      </Folge>
    </Zeichnung>
  );
}
