import { Etikett, F, Folge, KONTUR, Pfeil, Zeichnung } from './bausteine';

// Auslöser eines Delirs rund um den Kopf: Infekt, Flüssigkeitsmangel, Schmerzen, Operation,
// Medikamente, volle Blase. Sie erscheinen nacheinander und zeigen auf den Kopf in der Mitte.

type Art = 'fieber' | 'glas' | 'blitz' | 'bett' | 'pille' | 'tropfen';

const PUNKTE: { x: number; y: number; ty: number; text: string; art: Art; d: string }[] = [
  { x: 120, y: 170, ty: -76, text: 'Infekt, Fieber', art: 'fieber', d: 'M172 204 L284 290' },
  { x: 120, y: 350, ty: 92, text: 'Wenig trinken', art: 'glas', d: 'M186 350 L262 350' },
  { x: 120, y: 540, ty: 92, text: 'Schmerzen', art: 'blitz', d: 'M172 506 L284 410' },
  { x: 600, y: 170, ty: -76, text: 'Operation', art: 'bett', d: 'M548 204 L436 290' },
  { x: 600, y: 350, ty: 92, text: 'Medikamente', art: 'pille', d: 'M534 350 L458 350' },
  { x: 600, y: 540, ty: 92, text: 'Volle Blase', art: 'tropfen', d: 'M548 506 L436 410' },
];

function Zeichen({ art, x, y }: { art: Art; x: number; y: number }) {
  switch (art) {
    case 'fieber':
      return (
        <g>
          <rect x={x - 7} y={y - 30} width="14" height="42" rx="7" {...KONTUR} strokeWidth="3" />
          <circle cx={x} cy={y + 20} r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
          <rect x={x - 3} y={y - 14} width="6" height="28" fill={F.kupfer} />
        </g>
      );
    case 'glas':
      return (
        <g>
          <path d={`M${x - 20} ${y - 28} L${x + 20} ${y - 28} L${x + 15} ${y + 30} L${x - 15} ${y + 30} Z`} {...KONTUR} strokeWidth="3" />
          <path d={`M${x - 16} ${y + 18} L${x + 16} ${y + 18} L${x + 15} ${y + 28} L${x - 15} ${y + 28} Z`} fill={F.petrolHell} />
        </g>
      );
    case 'blitz':
      return <path d={`M${x + 6} ${y - 32} L${x - 16} ${y + 4} L${x} ${y + 4} L${x - 8} ${y + 32} L${x + 18} ${y - 6} L${x + 2} ${y - 6} Z`} fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />;
    case 'bett':
      return (
        <g>
          <path d={`M${x - 30} ${y - 22} L${x - 30} ${y + 24} M${x - 30} ${y + 8} L${x + 30} ${y + 8} L${x + 30} ${y + 24}`} {...KONTUR} strokeWidth="4" />
          <rect x={x - 24} y={y - 8} width="18" height="12" rx="5" fill={F.creme} />
          <rect x={x - 2} y={y - 6} width="30" height="12" rx="4" fill={F.petrolHell} />
        </g>
      );
    case 'pille':
      return (
        <g transform={`rotate(-35 ${x} ${y})`}>
          <rect x={x - 30} y={y - 13} width="60" height="26" rx="13" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <path d={`M${x} ${y - 13} L${x + 17} ${y - 13} A13 13 0 0 1 ${x + 17} ${y + 13} L${x} ${y + 13} Z`} fill={F.kupfer} />
        </g>
      );
    default:
      return <path d={`M${x} ${y - 30} C${x + 26} ${y} ${x + 22} ${y + 28} ${x} ${y + 28} C${x - 22} ${y + 28} ${x - 26} ${y} ${x} ${y - 30} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />;
  }
}

export default function DelirAusloeser() {
  return (
    <Zeichnung titel="Auslöser eines Delirs: Infekt und Fieber, zu wenig Flüssigkeit, Schmerzen, Operation und Krankenhaus, Medikamente, eine volle Blase oder Verstopfung. Oft kommen mehrere zusammen.">
      {/* Kopf in der Mitte */}
      <circle cx="360" cy="350" r="92" {...KONTUR} fill={F.creme} />
      <path d="M360 350 m-6 4 a10 10 0 1 1 14 -8 a22 22 0 1 1 -36 14 a36 36 0 1 1 62 -30 a50 50 0 1 1 -88 34" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />

      {PUNKTE.map((p, i) => (
        <Folge key={p.text} ab={0.4 + i * 0.9}>
          <circle cx={p.x} cy={p.y} r="56" {...KONTUR} fill={F.petrolDunkel} />
          <Zeichen art={p.art} x={p.x} y={p.y} />
          <Pfeil d={p.d} farbe={F.kupferHell} breite={4} />
          <Etikett x={p.x} y={p.y + p.ty} anker="middle">
            {p.text}
          </Etikett>
        </Folge>
      ))}

      <Etikett x={360} y={696} anker="middle" farbe={F.kupferHell}>
        Oft kommt mehreres zusammen
      </Etikett>
    </Zeichnung>
  );
}
