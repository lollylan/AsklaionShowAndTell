import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Die Patientenakte als Ordner in der Mitte; vier Arten von Unterlagen wandern hinein.

const QUELLEN = [
  { x: 130, y: 170, titel: 'Arztbriefe', nach: 'M190 200 L290 310', anker: 'middle' as const },
  { x: 590, y: 170, titel: 'Laborwerte', nach: 'M530 200 L430 310', anker: 'middle' as const },
  { x: 130, y: 560, titel: 'Befunde', nach: 'M190 530 L290 440', anker: 'middle' as const },
  { x: 590, y: 560, titel: 'Medikamente', nach: 'M530 530 L430 440', anker: 'middle' as const },
];

function Dokument({ x, y, art }: { x: number; y: number; art: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-44" y="-56" width="88" height="112" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      {art === 0 && (
        <g stroke={F.leise} strokeWidth="6" strokeLinecap="round">
          <path d="M-28 -32 L28 -32 M-28 -10 L28 -10 M-28 12 L28 12 M-28 34 L6 34" />
        </g>
      )}
      {art === 1 && (
        <g>
          <path d="M-10 -38 L-10 -6 L-28 30 Q-30 38 -22 38 L22 38 Q30 38 28 30 L10 -6 L10 -38 Z" fill="none" stroke={F.petrolDunkel} strokeWidth="4" strokeLinejoin="round" />
          <path d="M-20 16 L20 16 L26 30 Q28 36 22 36 L-22 36 Q-28 36 -26 30 Z" fill={F.kupfer} />
        </g>
      )}
      {art === 2 && (
        <path d="M-32 6 L-16 6 L-8 -24 L4 30 L12 -6 L18 6 L32 6" fill="none" stroke={F.petrolDunkel} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {art === 3 && (
        <g>
          <ellipse cx="0" cy="-12" rx="28" ry="13" fill={F.kupferHell} stroke={F.petrolDunkel} strokeWidth="4" transform="rotate(-25 0 -12)" />
          <circle cx="-8" cy="26" r="11" fill={F.petrolHell} stroke={F.petrolDunkel} strokeWidth="4" />
          <circle cx="20" cy="22" r="11" fill="none" stroke={F.petrolDunkel} strokeWidth="4" />
        </g>
      )}
    </g>
  );
}

export default function ERezeptUndEpaAkte() {
  return (
    <Zeichnung titel="Die elektronische Patientenakte als digitaler Ordner: Arztbriefe, Laborwerte, Befunde und die Liste der Medikamente liegen an einem Ort.">
      <Etikett x={360} y={62} anker="middle">
        Alles an einem Ort
      </Etikett>

      {/* Ordner */}
      <path d="M250 300 L250 440 Q250 452 262 452 L458 452 Q470 452 470 440 L470 322 Q470 310 458 310 L350 310 L332 288 L262 288 Q250 288 250 300 Z" {...KONTUR} fill={F.petrol} />
      <path d="M250 340 L470 340" {...KONTUR} />
      <Etikett x={360} y={410} anker="middle">
        ePA
      </Etikett>

      {QUELLEN.map((q, i) => (
        <Folge key={q.titel} ab={0.5 + i * 0.8}>
          <path d={q.nach} stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 10" fill="none" />
          <Fluss d={q.nach} farbe={F.kupferHell} dauer={1.3} ab={0.5 + i * 0.8} />
          <Dokument x={q.x} y={q.y} art={i} />
          <Etikett x={q.x} y={q.y + 92} anker={q.anker}>
            {q.titel}
          </Etikett>
        </Folge>
      ))}

      <Unterzeile x={360} y={96} anker="middle">
        Die Kasse kann nicht mitlesen
      </Unterzeile>
    </Zeichnung>
  );
}
