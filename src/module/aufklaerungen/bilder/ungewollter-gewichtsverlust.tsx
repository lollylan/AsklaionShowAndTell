import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Gewichtskurve über zwölf Monate: von 80 Kilo langsam abwärts. Die gestrichelte Linie zeigt
// fünf Prozent weniger (76 Kilo); darunter wird abgeklärt.
// In Bewegung zeichnet sich die Kurve, danach erscheint der Hinweis.

const NULL_X = 110;
const NULL_Y = 560;
const MONAT = 45;
const mx = (m: number) => NULL_X + m * MONAT;
const ky = (kg: number) => NULL_Y - (kg - 70) * 36;

export default function UngewollterGewichtsverlust() {
  return (
    <Zeichnung titel="Gewichtskurve über zwölf Monate. Das Gewicht sinkt von 80 Kilo langsam auf etwa 74 Kilo. Eine gestrichelte Linie bei 76 Kilo zeigt fünf Prozent weniger: Wer ohne Absicht mehr verliert, sollte das abklären lassen.">
      {/* Achsen */}
      <path d={`M${NULL_X} ${NULL_Y} L${NULL_X} 130`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <path d={`M${NULL_X} ${NULL_Y} L${mx(12.6)} ${NULL_Y}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      {[0, 3, 6, 9, 12].map((m) => (
        <g key={m}>
          <path d={`M${mx(m)} ${NULL_Y} L${mx(m)} ${NULL_Y + 10}`} stroke={F.linie} strokeWidth="3" />
          <text x={mx(m)} y={NULL_Y + 38} textAnchor="middle" fontSize="22" fill={F.leise}>
            {m}
          </text>
        </g>
      ))}
      {[72, 76, 80].map((kg) => (
        <g key={kg}>
          <path d={`M${NULL_X - 10} ${ky(kg)} L${NULL_X} ${ky(kg)}`} stroke={F.linie} strokeWidth="3" />
          <text x={NULL_X - 18} y={ky(kg) + 8} textAnchor="end" fontSize="22" fill={F.leise}>
            {kg}
          </text>
        </g>
      ))}
      <Unterzeile x={mx(12.6)} y={NULL_Y + 72} anker="end">
        Monate
      </Unterzeile>
      <Etikett x={NULL_X + 20} y={124}>
        Gewicht in Kilo
      </Etikett>

      {/* Schwelle: fünf Prozent weniger */}
      <path d={`M${NULL_X} ${ky(76)} L${mx(12.4)} ${ky(76)}`} stroke={F.kupferHell} strokeWidth="3" strokeDasharray="10 10" />
      <Etikett x={NULL_X + 20} y={ky(76) + 40} farbe={F.kupferHell}>
        5 Prozent weniger
      </Etikett>
      <Unterzeile x={NULL_X + 20} y={ky(76) + 70}>
        bei 80 Kilo sind das 4 Kilo
      </Unterzeile>

      {/* Verlauf */}
      <Wachsen d={`M${mx(0)} ${ky(80)} C${mx(2)} ${ky(79.9)} ${mx(3.4)} ${ky(79.2)} ${mx(5)} ${ky(77.8)} S${mx(9)} ${ky(74.6)} ${mx(12)} ${ky(73.8)}`} farbe={F.kupfer} breite={8} dauer={4} />
      <circle cx={mx(0)} cy={ky(80)} r="9" fill={F.creme} stroke={F.kupfer} strokeWidth="4" />

      <Folge ab={4.2} von={0}>
        <circle cx={mx(12)} cy={ky(73.8)} r="9" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <Etikett x={mx(12.4)} y={ky(73.8) + 60} anker="end" farbe={F.kupferHell}>
          ohne Absicht: abklären
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
