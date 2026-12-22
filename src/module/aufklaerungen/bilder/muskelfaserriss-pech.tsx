import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Die PECH-Regel als vier Kacheln: Pause, Eis, Compression (Druckverband), Hochlagern.
// In Bewegung erscheinen die Kacheln in dieser Reihenfolge.

const B = 290;
const H = 250;
const ORTE: [number, number][] = [
  [50, 110],
  [380, 110],
  [50, 400],
  [380, 400],
];

function Pause({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="56" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <rect x={x - 24} y={y - 28} width="16" height="56" rx="5" fill={F.creme} />
      <rect x={x + 8} y={y - 28} width="16" height="56" rx="5" fill={F.creme} />
    </g>
  );
}

function Eis({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={F.creme} strokeWidth="6" strokeLinecap="round">
      {[0, 60, 120].map((w) => (
        <g key={w} transform={`rotate(${w} ${x} ${y})`}>
          <path d={`M${x} ${y - 56} L${x} ${y + 56}`} />
          <path d={`M${x - 14} ${y - 44} L${x} ${y - 30} L${x + 14} ${y - 44}`} fill="none" />
          <path d={`M${x - 14} ${y + 44} L${x} ${y + 30} L${x + 14} ${y + 44}`} fill="none" />
        </g>
      ))}
    </g>
  );
}

function Verband({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 96} y={y - 30} width="192" height="60" rx="30" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <rect x={x - 44} y={y - 34} width="88" height="68" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      {[-22, 0, 22].map((d) => (
        <path key={d} d={`M${x + d - 10} ${y - 32} L${x + d + 10} ${y + 32}`} stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Hoch({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* Liege, Kissen, Bein schräg nach oben */}
      <path d={`M${x - 110} ${y + 50} L${x + 110} ${y + 50}`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
      <path d={`M${x + 10} ${y + 46} L${x + 100} ${y + 46} L${x + 100} ${y - 4} Z`} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${x - 96} ${y + 26} L${x - 10} ${y + 26} L${x + 84} ${y - 28}`} fill="none" stroke={F.linie} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x - 96} ${y + 26} L${x - 10} ${y + 26} L${x + 84} ${y - 28}`} fill="none" stroke={F.petrolHell} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x + 84} ${y - 70} L${x + 84} ${y - 52}`} stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" markerStart="url(#pfeilspitze)" />
    </g>
  );
}

const KACHELN = [
  { titel: 'Pause machen', unter: 'sofort aufhören', Bild: Pause },
  { titel: 'Eis', unter: '10 bis 20 Minuten', Bild: Eis },
  { titel: 'Compression', unter: 'elastischer Verband', Bild: Verband },
  { titel: 'Hochlagern', unter: 'über Herzhöhe', Bild: Hoch },
];

export default function MuskelfaserrissPech() {
  return (
    <Zeichnung titel="Die PECH-Regel für die ersten zwei Tage: Pause, also sofort aufhören. Eis, jeweils 10 bis 20 Minuten mit einem Tuch dazwischen. Compression mit einem elastischen Verband. Hochlagern über Herzhöhe.">
      <Etikett x={360} y={60} anker="middle" farbe={F.kupferHell}>
        Sofort: die PECH-Regel
      </Etikett>
      <Unterzeile x={360} y={90} anker="middle">
        in den ersten zwei Tagen
      </Unterzeile>
      {KACHELN.map(({ titel, unter, Bild }, i) => {
        const [x, y] = ORTE[i];
        return (
          <Folge key={titel} ab={0.4 + i * 1.1} von={0.12}>
            <rect x={x} y={y} width={B} height={H} rx="18" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
            <Bild x={x + B / 2} y={y + 88} />
            <Etikett x={x + B / 2} y={y + 196} anker="middle">
              {titel}
            </Etikett>
            <Unterzeile x={x + B / 2} y={y + 228} anker="middle" farbe={F.linie}>
              {unter}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
