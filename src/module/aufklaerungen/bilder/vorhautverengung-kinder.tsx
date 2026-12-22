import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

const BODEN = 500;
// Anteil der Jungen mit noch enger Vorhaut, als Balkenhöhe (voll = 330).
const BALKEN: { x: number; hoehe: number; wert: string; alter: string }[] = [
  { x: 120, hoehe: 318, wert: 'fast alle', alter: 'Geburt' },
  { x: 280, hoehe: 165, wert: 'jeder zweite', alter: '7 Jahre' },
  { x: 440, hoehe: 110, wert: 'jeder dritte', alter: '10 Jahre' },
  { x: 600, hoehe: 8, wert: '1 von 100', alter: 'nach Pubertät' },
];

/** Balken: Wie oft ist die Vorhaut noch eng? Mit dem Alter wird es von selbst immer seltener. */
export default function VorhautverengungKinder() {
  return (
    <Zeichnung titel="Balken zeigen, wie oft die Vorhaut bei Jungen noch eng ist: bei der Geburt bei fast allen, mit sieben Jahren bei jedem zweiten, mit zehn Jahren bei jedem dritten, nach der Pubertät nur noch bei einem von hundert. Darunter: weitet sich von selbst, nie mit Gewalt zurückziehen">
      <Etikett x={360} y={70} anker="middle">
        Vorhaut noch eng
      </Etikett>
      <path d={`M50 ${BODEN} L670 ${BODEN}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {BALKEN.map((b, i) => (
        <Folge key={b.x} ab={0.5 + i * 0.8}>
          <rect x={b.x - 45} y={BODEN - b.hoehe} width="90" height={b.hoehe} rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <Unterzeile x={b.x} y={BODEN - b.hoehe - 16} anker="middle" farbe={F.linie}>
            {b.wert}
          </Unterzeile>
          <Unterzeile x={b.x} y={BODEN + 36} anker="middle">
            {b.alter}
          </Unterzeile>
        </Folge>
      ))}
      <Folge ab={3.8}>
        <rect x="60" y="576" width="600" height="110" rx="24" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Etikett x={360} y={622} anker="middle">
          weitet sich von selbst
        </Etikett>
        <Unterzeile x={360} y={658} anker="middle" farbe={F.kupferHell}>
          nie mit Gewalt zurückziehen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
