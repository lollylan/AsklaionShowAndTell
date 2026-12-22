import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Behandlung in drei Stufen: erst Tagebuch und Lebensstil, dann Linderung einzelner
// Beschwerden, bei schwerer Form Pille oder SSRI.

const STUFEN: { x: number; oben: number; titel: string; zeilen: [string, string]; farbe: string }[] = [
  { x: 50, oben: 500, titel: 'Zuerst', zeilen: ['Tagebuch,', 'Bewegung, Schlaf'], farbe: F.petrol },
  { x: 260, oben: 400, titel: 'Lindern', zeilen: ['Schmerzmittel,', 'Mönchspfeffer'], farbe: F.petrolHell },
  { x: 470, oben: 300, titel: 'Wenn nötig', zeilen: ['Pille,', 'SSRI bei PMDS'], farbe: F.kupfer },
];

export default function PmsBehandlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Drei Stufen der Behandlung: zuerst Tagebuch, Bewegung und Schlaf; dann Lindern mit Schmerzmitteln oder Mönchspfeffer; wenn nötig die Pille oder bei der schweren Form PMDS ein SSRI"
    >
      {STUFEN.map((s, i) => (
        <Folge key={s.x} ab={0.5 + i * 0.9}>
          <rect x={s.x} y={s.oben} width="200" height={650 - s.oben} rx="14" fill={s.farbe} stroke={F.linie} strokeWidth="4" />
          <Etikett x={s.x + 100} y={s.oben - 84} anker="middle" farbe={i === 2 ? F.kupferHell : F.linie}>
            {s.titel}
          </Etikett>
          <Unterzeile x={s.x + 100} y={s.oben - 50} anker="middle">
            {s.zeilen[0]}
          </Unterzeile>
          <Unterzeile x={s.x + 100} y={s.oben - 22} anker="middle">
            {s.zeilen[1]}
          </Unterzeile>
          <text x={s.x + 100} y={s.oben + 62} textAnchor="middle" fontSize="44" fontWeight="700" fill={F.linie}>
            {i + 1}
          </text>
        </Folge>
      ))}
    </Zeichnung>
  );
}
