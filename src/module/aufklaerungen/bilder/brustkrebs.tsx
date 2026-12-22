import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const LAEPPCHEN: [number, number][] = [
  [330, 250], [300, 330], [320, 420], [360, 480], [390, 300],
];

// Zackiger Knoten: unregelmäßiger Stern um (430, 356).
const KNOTEN = Array.from({ length: 16 }, (_, i) => {
  const w = (i / 16) * Math.PI * 2;
  const r = i % 2 === 0 ? 40 : 24;
  return `${(430 + Math.cos(w) * r).toFixed(1)} ${(356 + Math.sin(w) * r).toFixed(1)}`;
}).join(' L');

/** Brust von der Seite (Schema) mit Drüsenläppchen und Milchgängen; in einem Milchgang ein Tumor. */
export default function Brustkrebs() {
  return (
    <Zeichnung titel="Schema der Brust von der Seite mit Drüsenläppchen und Milchgängen, die zur Brustwarze laufen. In einem Milchgang sitzt ein derber, unregelmäßig begrenzter Knoten: der Tumor">
      <path d="M200 90 L200 640" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      <path
        d="M200 150 C420 170 566 296 566 400 C566 486 482 546 380 546 C300 546 240 530 200 520 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      <ellipse cx="572" cy="400" rx="12" ry="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      {LAEPPCHEN.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x} ${y} Q${(x + 560) / 2} ${(y + 400) / 2 + 10} 560 400`} fill="none" stroke={F.leise} strokeWidth="3" />
          <circle cx={x} cy={y} r="18" fill={F.petrolHell} stroke={F.leise} strokeWidth="2" />
        </g>
      ))}

      <Folge ab={0.8}>
        <path d={`M${KNOTEN} Z`} fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Zeiger von={[540, 190]} nach={[452, 332]} />
        <Etikett x={470} y={140} farbe={F.kupferHell}>
          Tumor
        </Etikett>
        <Unterzeile x={470} y={172}>
          derb, unscharf begrenzt
        </Unterzeile>
      </Folge>

      <Zeiger von={[300, 592]} nach={[316, 440]} />
      <Etikett x={230} y={630}>
        Drüsenläppchen
      </Etikett>
      <Zeiger von={[600, 566]} nach={[506, 430]} />
      <Etikett x={680} y={600} anker="end">
        Milchgang
      </Etikett>
      <Unterzeile x={680} y={470} anker="end">
        Brustwarze
      </Unterzeile>
    </Zeichnung>
  );
}
