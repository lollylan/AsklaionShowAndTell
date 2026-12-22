import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Teufelskreis der Mangelernährung im Alter: wenig Appetit – Gewicht und Muskeln schwinden –
// weniger Kraft – Einkaufen, Kochen und Essen fallen schwerer. In Bewegung erscheinen die vier
// Stationen nacheinander, Punkte laufen im Kreis.

const STATIONEN: { x: number; y: number; oben: string; unten: string }[] = [
  { x: 360, y: 150, oben: 'Wenig Appetit', unten: 'kaum Durst' },
  { x: 560, y: 350, oben: 'Gewicht sinkt', unten: 'Muskeln schwinden' },
  { x: 360, y: 550, oben: 'Weniger Kraft', unten: 'Stürze, Infekte' },
  { x: 160, y: 350, oben: 'Essen fällt schwer', unten: 'einkaufen, kochen' },
];

const WEGE = [
  'M506 150 Q560 156 560 296',
  'M560 404 Q560 544 508 550',
  'M214 550 Q160 544 160 404',
  'M160 296 Q160 156 212 150',
];

export default function MangelernaehrungImAlter() {
  return (
    <Zeichnung titel="Teufelskreis: Wer wenig Appetit und Durst hat, verliert Gewicht und Muskeln, wird schwächer, stürzt leichter und bekommt eher Infekte. Dann fallen Einkaufen, Kochen und Essen noch schwerer. Früh gegensteuern unterbricht den Kreis.">
      {WEGE.map((d) => (
        <g key={d}>
          <Pfeil d={d} farbe={F.leise} />
          <Fluss d={d} farbe={F.kupferHell} dauer={1.6} />
        </g>
      ))}

      {/* Teller in der Mitte */}
      <circle cx="360" cy="350" r="50" {...KONTUR} fill={F.petrolDunkel} />
      <circle cx="360" cy="350" r="32" fill="none" stroke={F.leise} strokeWidth="2" />
      <path d="M346 356 q8 -16 22 -6 q10 10 -4 16 q-14 4 -18 -10 Z" fill={F.kupfer} />

      {STATIONEN.map((s, i) => (
        <Folge key={s.oben} ab={i * 1.2}>
          <rect x={s.x - 140} y={s.y - 50} width="280" height="100" rx="18" {...KONTUR} fill={i === 1 || i === 2 ? F.petrolDunkel : F.petrol} stroke={i === 1 || i === 2 ? F.kupfer : F.linie} />
          <Etikett x={s.x} y={s.y - 6} anker="middle">
            {s.oben}
          </Etikett>
          <Unterzeile x={s.x} y={s.y + 26} anker="middle">
            {s.unten}
          </Unterzeile>
        </Folge>
      ))}

      <Etikett x={360} y={660} anker="middle" farbe={F.kupferHell}>
        Früh gegensteuern
      </Etikett>
      <Unterzeile x={360} y={692} anker="middle">
        wiegen, anreichern, Hilfe holen
      </Unterzeile>
    </Zeichnung>
  );
}
