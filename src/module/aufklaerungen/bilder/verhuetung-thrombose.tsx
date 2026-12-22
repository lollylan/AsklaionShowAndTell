import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Thrombosen je 10.000 Frauen und Jahr: ohne Pille, mit Levonorgestrel-Pille und mit
// Drospirenon, Desogestrel oder Gestoden. Der helle Teil des Balkens zeigt die Spanne.

const X0 = 72;
const JE = 46;

const ZEILEN: { y: number; titel: string; text: string; von: number; bis: number; farbe: string }[] = [
  { y: 90, titel: 'Ohne Pille', text: '2 von 10.000 Frauen im Jahr', von: 2, bis: 2, farbe: F.petrolHell },
  { y: 270, titel: 'Pille mit Levonorgestrel', text: '5 bis 7 von 10.000', von: 5, bis: 7, farbe: F.leise },
  { y: 450, titel: 'Drospirenon, Desogestrel, Gestoden', text: '9 bis 12 von 10.000', von: 9, bis: 12, farbe: F.kupfer },
];

export default function VerhuetungThrombose() {
  return (
    <Zeichnung
      spiegelbar
      titel="Drei Balken: Ohne Pille bekommen etwa 2 von 10.000 Frauen im Jahr eine Thrombose, mit einer Pille mit Levonorgestrel 5 bis 7, mit Drospirenon, Desogestrel oder Gestoden 9 bis 12. Am höchsten ist das Risiko im ersten Jahr"
    >
      {ZEILEN.map((z, i) => (
        <g key={z.y}>
          <Etikett x={60} y={z.y} farbe={i === 2 ? F.kupferHell : F.linie}>
            {z.titel}
          </Etikett>
          <Unterzeile x={60} y={z.y + 32}>
            {z.text}
          </Unterzeile>
          {z.bis > z.von && (
            <path d={`M${X0} ${z.y + 72} L${X0 + z.bis * JE} ${z.y + 72}`} stroke={z.farbe} strokeWidth="28" strokeLinecap="round" opacity="0.4" />
          )}
          <Wachsen d={`M${X0} ${z.y + 72} L${X0 + z.von * JE} ${z.y + 72}`} farbe={z.farbe} breite={28} ab={0.4 + i * 0.9} dauer={1.1} />
        </g>
      ))}
      <path d="M60 610 L660 610" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Unterzeile x={60} y={656}>
        Am höchsten im ersten Jahr und nach einer Pause
      </Unterzeile>
    </Zeichnung>
  );
}
