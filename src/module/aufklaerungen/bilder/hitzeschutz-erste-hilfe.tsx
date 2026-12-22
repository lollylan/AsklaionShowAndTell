import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Erste Hilfe bei Hitzschlag in vier Schritten, die nacheinander erscheinen: Notruf, in den
// Schatten, kühlen, trinken nur bei wachem Menschen.

const SCHRITTE: { x: number; y: number; oben: string; unten: string }[] = [
  { x: 190, y: 60, oben: '112 rufen', unten: 'im Zweifel immer' },
  { x: 530, y: 60, oben: 'In den Schatten', unten: 'Kleidung öffnen' },
  { x: 190, y: 380, oben: 'Kühlen', unten: 'feuchte Tücher, fächeln' },
  { x: 530, y: 380, oben: 'Trinken', unten: 'nur wenn wach' },
];

function Telefon({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 42} y={y - 70} width="84" height="140" rx="16" {...KONTUR} fill={F.tief} />
      <rect x={x - 30} y={y - 52} width="60" height="84" rx="6" fill={F.kupfer} />
      <circle cx={x} cy={y + 50} r="7" fill={F.linie} />
      <path d={`M${x - 14} ${y - 22} l0 26 M${x} ${y - 22} l0 26 M${x + 10} ${y - 16} q8 -10 14 0 q2 8 -14 20 l16 0`} stroke={F.creme} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

function Schirm({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 84} ${y - 6} A84 70 0 0 1 ${x + 84} ${y - 6} Z`} {...KONTUR} fill={F.petrolHell} />
      <path d={`M${x} ${y - 76} L${x} ${y + 60}`} {...KONTUR} />
      {/* liegender Mensch */}
      <circle cx={x - 46} cy={y + 46} r="15" {...KONTUR} fill={F.creme} />
      <path d={`M${x - 26} ${y + 52} L${x + 66} ${y + 52}`} stroke={F.creme} strokeWidth="18" strokeLinecap="round" />
      <path d={`M${x - 84} ${y + 70} L${x + 84} ${y + 70}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Tuch({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 4} r="56" {...KONTUR} fill={F.creme} />
      <path d={`M${x - 54} ${y - 22} C${x - 30} ${y - 46} ${x + 30} ${y - 46} ${x + 54} ${y - 22} L${x + 50} ${y - 2} C${x + 26} ${y - 22} ${x - 26} ${y - 22} ${x - 50} ${y - 2} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${x - 18} ${y + 8} l0 1 M${x + 18} ${y + 8} l0 1`} stroke={F.tief} strokeWidth="8" strokeLinecap="round" />
      <path d={`M${x - 12} ${y + 30} q12 6 24 0`} {...KONTUR} stroke={F.tief} strokeWidth="3" />
      <path d={`M${x - 78} ${y + 10} q-8 14 0 22 q8 -8 0 -22 Z M${x + 78} ${y + 10} q-8 14 0 22 q8 -8 0 -22 Z`} fill={F.linie} />
    </g>
  );
}

function Glas({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 36} ${y - 22} L${x + 36} ${y - 22} L${x + 28} ${y + 62} L${x - 28} ${y + 62} Z`} fill={F.petrolHell} />
      <path d={`M${x - 40} ${y - 64} L${x + 40} ${y - 64} L${x + 28} ${y + 66} L${x - 28} ${y + 66} Z`} {...KONTUR} />
    </g>
  );
}

export default function HitzeschutzErsteHilfe() {
  const bilder = [Telefon, Schirm, Tuch, Glas];
  return (
    <Zeichnung titel="Erste Hilfe bei Verdacht auf Hitzschlag: den Notruf 112 wählen, die Person in den Schatten bringen und enge Kleidung öffnen, mit feuchten Tüchern kühlen und Luft zufächeln, zu trinken nur geben, wenn sie wach ist.">
      {SCHRITTE.map((s, i) => {
        const Bild = bilder[i];
        return (
          <Folge key={s.oben} ab={i * 1.2}>
            <Bild x={s.x} y={s.y + 110} />
            <circle cx={s.x - 130} cy={s.y + 40} r="24" fill={i === 0 ? F.kupfer : F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
            <text x={s.x - 130} y={s.y + 49} textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
            <Etikett x={s.x} y={s.y + 232} anker="middle">
              {s.oben}
            </Etikett>
            <Unterzeile x={s.x} y={s.y + 262} anker="middle">
              {s.unten}
            </Unterzeile>
          </Folge>
        );
      })}
      <path d="M360 60 L360 660 M40 352 L680 352" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" opacity="0.5" />
    </Zeichnung>
  );
}
