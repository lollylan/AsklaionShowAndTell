import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vorbeugen im Krankenhaus: Brille, Hörgerät, Uhr und Kalender, vertraute Menschen, trinken,
// aufstehen. Sechs Kacheln, die nacheinander erscheinen.

type Art = 'brille' | 'ohr' | 'uhr' | 'herz' | 'glas' | 'schritte';

const KACHELN: { x: number; y: number; text: string; art: Art }[] = [
  { x: 130, y: 220, text: 'Brille', art: 'brille' },
  { x: 360, y: 220, text: 'Hörgerät', art: 'ohr' },
  { x: 590, y: 220, text: 'Uhr', art: 'uhr' },
  { x: 130, y: 460, text: 'Vertraute', art: 'herz' },
  { x: 360, y: 460, text: 'Trinken', art: 'glas' },
  { x: 590, y: 460, text: 'Aufstehen', art: 'schritte' },
];

function Zeichen({ art, x, y }: { art: Art; x: number; y: number }) {
  switch (art) {
    case 'brille':
      return (
        <g>
          <circle cx={x - 30} cy={y} r="24" {...KONTUR} fill={F.petrolHell} fillOpacity="0.5" />
          <circle cx={x + 30} cy={y} r="24" {...KONTUR} fill={F.petrolHell} fillOpacity="0.5" />
          <path d={`M${x - 6} ${y - 4} q6 -8 12 0 M${x - 54} ${y - 6} l-14 -14 M${x + 54} ${y - 6} l14 -14`} {...KONTUR} />
        </g>
      );
    case 'ohr':
      return (
        <g>
          <path d={`M${x - 8} ${y + 40} C${x - 40} ${y + 10} ${x - 36} ${y - 44} ${x + 2} ${y - 44} C${x + 36} ${y - 44} ${x + 40} ${y - 4} ${x + 14} ${y + 10} C${x + 4} ${y + 18} ${x + 12} ${y + 36} ${x - 8} ${y + 40} Z`} {...KONTUR} fill={F.creme} />
          <path d={`M${x - 10} ${y - 8} C${x - 12} ${y - 30} ${x + 18} ${y - 30} ${x + 14} ${y - 8}`} {...KONTUR} stroke={F.tief} strokeWidth="3" />
          <path d={`M${x + 22} ${y - 44} C${x + 56} ${y - 40} ${x + 56} ${y + 8} ${x + 34} ${y + 16}`} fill="none" stroke={F.kupfer} strokeWidth="12" strokeLinecap="round" />
        </g>
      );
    case 'uhr':
      return (
        <g>
          <circle cx={x} cy={y} r="42" {...KONTUR} fill={F.creme} />
          <path d={`M${x} ${y - 26} L${x} ${y} L${x + 18} ${y + 10}`} {...KONTUR} stroke={F.tief} />
          <circle cx={x} cy={y} r="4" fill={F.kupfer} />
        </g>
      );
    case 'herz':
      return (
        <g>
          <circle cx={x - 26} cy={y - 20} r="17" {...KONTUR} fill={F.creme} />
          <circle cx={x + 26} cy={y - 20} r="17" {...KONTUR} fill={F.creme} />
          <path d={`M${x - 54} ${y + 42} q0 -38 28 -38 q20 0 26 18 q6 -18 26 -18 q28 0 28 38`} {...KONTUR} fill={F.petrolHell} />
          <path d={`M${x} ${y + 40} c-22 -14 -12 -32 0 -20 c12 -12 22 6 0 20 Z`} fill={F.kupfer} />
        </g>
      );
    case 'glas':
      return (
        <g>
          <path d={`M${x - 25} ${y - 14} L${x + 25} ${y - 14} L${x + 20} ${y + 40} L${x - 20} ${y + 40} Z`} fill={F.petrolHell} />
          <path d={`M${x - 28} ${y - 42} L${x + 28} ${y - 42} L${x + 20} ${y + 42} L${x - 20} ${y + 42} Z`} {...KONTUR} />
        </g>
      );
    default:
      return (
        <g fill={F.creme} stroke={F.linie} strokeWidth="3">
          <ellipse cx={x - 22} cy={y + 14} rx="15" ry="27" transform={`rotate(-12 ${x - 22} ${y + 14})`} />
          <ellipse cx={x + 22} cy={y - 14} rx="15" ry="27" transform={`rotate(12 ${x + 22} ${y - 14})`} />
        </g>
      );
  }
}

export default function DelirVorbeugen() {
  return (
    <Zeichnung titel="Das hilft im Krankenhaus gegen ein Delir: Brille und Hörgerät tragen, Uhr und Kalender am Bett, vertraute Menschen, genug trinken, früh aufstehen und bewegen. Tagsüber wach, nachts schlafen.">
      <Etikett x={360} y={70} anker="middle">
        Das hilft im Krankenhaus
      </Etikett>
      <Unterzeile x={360} y={102} anker="middle">
        ganz ohne Medikamente
      </Unterzeile>

      {KACHELN.map((k, i) => (
        <Folge key={k.text} ab={0.4 + i * 0.8}>
          <rect x={k.x - 100} y={k.y - 82} width="200" height="200" rx="20" {...KONTUR} fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
          <Zeichen art={k.art} x={k.x} y={k.y - 14} />
          <Etikett x={k.x} y={k.y + 98} anker="middle">
            {k.text}
          </Etikett>
        </Folge>
      ))}

      <Etikett x={360} y={660} anker="middle" farbe={F.kupferHell}>
        Tags wach, nachts schlafen
      </Etikett>
    </Zeichnung>
  );
}
