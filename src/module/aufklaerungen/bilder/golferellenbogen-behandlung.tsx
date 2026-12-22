import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Spritze } from './hand-herz-teile';
import { Verboten } from './kacheln-teile';

// Zeitstrahl: entlasten, üben, wieder belasten – das dauert Monate. Darunter, was wenig bringt.

const Y = 210;
const STATIONEN: { x: number; ab: number; etikett: string; unterzeile: string }[] = [
  { x: 130, ab: 0.4, etikett: 'Arm entlasten', unterzeile: 'Tage bis Wochen' },
  { x: 360, ab: 1.4, etikett: 'üben', unterzeile: 'dreimal täglich' },
  { x: 590, ab: 2.4, etikett: 'belasten', unterzeile: 'langsam mehr' },
];

export default function GolferellenbogenBehandlung() {
  return (
    <Zeichnung spiegelbar titel="Ein Zeitstrahl über ein bis drei Monate mit drei Stationen: zuerst entlasten für Tage bis Wochen, dann dehnen und kräftigen, etwa dreimal täglich, dann langsam wieder mehr belasten. Darunter: Kortisonspritzen lindern nur kurz und sind auf Dauer eher schlechter">
      <Etikett x={360} y={90} anker="middle">
        Ein bis drei Monate Geduld
      </Etikett>
      <path d={`M130 ${Y} H590`} stroke={F.leise} strokeWidth="6" strokeLinecap="round" opacity="0.4" />
      <Wachsen d={`M130 ${Y} H590`} farbe={F.kupferHell} breite={6} ab={0.6} dauer={2.4} />
      {STATIONEN.map((s, i) => (
        <Folge key={s.x} ab={s.ab}>
          <circle cx={s.x} cy={Y} r="34" fill={i === 1 ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="4" />
          <text x={s.x} y={Y + 10} textAnchor="middle" fontSize="28" fontWeight="700" fill={F.linie}>
            {i + 1}
          </text>
          <Etikett x={s.x} y={Y + 84} anker="middle" farbe={i === 1 ? F.kupferHell : F.linie}>
            {s.etikett}
          </Etikett>
          <Unterzeile x={s.x} y={Y + 118} anker="middle">
            {s.unterzeile}
          </Unterzeile>
        </Folge>
      ))}

      <path d="M60 400 L660 400" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Folge ab={3.4}>
        <g transform="translate(150 530)">
          <g transform="scale(0.72)">
            <Spritze />
          </g>
          <Verboten r={78} />
        </g>
        <Etikett x={270} y={500}>
          Kortisonspritze
        </Etikett>
        <Unterzeile x={270} y={536}>
          lindert nur kurz,
        </Unterzeile>
        <Unterzeile x={270} y={566}>
          auf Dauer eher schlechter
        </Unterzeile>
        <Unterzeile x={270} y={626}>
          Operation: nur selten nötig
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
