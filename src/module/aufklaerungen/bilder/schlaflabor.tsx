import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const STUFEN: { y: number; titel: string; unter: string; wichtig?: boolean }[] = [
  { y: 150, titel: 'Gespräch', unter: 'Fragebogen und Untersuchung' },
  { y: 360, titel: 'Messung zu Hause', unter: 'eine Nacht im eigenen Bett' },
  { y: 570, titel: 'Schlaflabor', unter: 'nur wenn nötig', wichtig: true },
];

/** Die Abklärung in drei Stufen: Gespräch, Messung zu Hause, bei Bedarf Schlaflabor. */
export default function Schlaflabor() {
  return (
    <Zeichnung titel="Drei Stufen untereinander: erstens Gespräch mit Fragebogen und Untersuchung, zweitens Messung zu Hause, eine Nacht im eigenen Bett, drittens das Schlaflabor, nur wenn nötig">
      {STUFEN.map((s, i) => (
        <Folge key={s.titel} ab={0.3 + i * 1.2}>
          {i > 0 && <Pfeil d={`M120 ${s.y - 148} L120 ${s.y - 68}`} farbe={F.leise} breite={4} />}
          <circle cx="120" cy={s.y} r="50" fill={s.wichtig ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="4" />
          <text x="120" y={s.y + 14} textAnchor="middle" fontSize="40" fontWeight="700" fill={F.linie}>
            {i + 1}
          </text>
          <Etikett x={200} y={s.y - 4} farbe={s.wichtig ? F.kupferHell : F.linie}>
            {s.titel}
          </Etikett>
          <Unterzeile x={200} y={s.y + 28}>
            {s.unter}
          </Unterzeile>
        </Folge>
      ))}

      {/* Klemmbrett */}
      <Folge ab={0.3}>
        <rect x="574" y="104" width="76" height="96" rx="8" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="596" y="94" width="32" height="18" rx="6" fill={F.linie} />
        <path d="M590 136 L634 136 M590 156 L634 156 M590 176 L618 176" {...KONTUR} stroke={F.leise} />
      </Folge>
      {/* Haus */}
      <Folge ab={1.5}>
        <path d="M566 362 L612 318 L658 362" {...KONTUR} />
        <path d="M578 356 L578 408 L646 408 L646 356" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="602" y="374" width="20" height="34" fill={F.leise} />
      </Folge>
      {/* Bett mit Messkurve */}
      <Folge ab={2.7}>
        <path d="M562 600 L662 600 M566 600 L566 560 M658 600 L658 584" {...KONTUR} />
        <rect x="570" y="574" width="26" height="14" rx="7" fill={F.linie} />
        <path d="M600 590 C620 568 640 572 656 590" {...KONTUR} fill={F.petrolHell} />
        <path d="M566 540 l14 0 l8 -16 l10 30 l8 -14 l14 0 l8 -12 l8 12 l22 0" {...KONTUR} stroke={F.kupferHell} />
      </Folge>
    </Zeichnung>
  );
}
