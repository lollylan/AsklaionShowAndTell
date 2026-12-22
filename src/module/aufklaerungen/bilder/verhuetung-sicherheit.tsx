import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Sicherheit der Verhütungsmethoden als Balken: je länger, desto sicherer.
// Spirale, Stäbchen und Sterilisation oben, Kalender und „Aufpassen“ unten.

const ZEILEN: { y: number; titel: string; text: string; bis: number; farbe: string }[] = [
  { y: 80, titel: 'Spirale, Stäbchen, Sterilisation', text: 'unter 1 von 100 Frauen im Jahr schwanger', bis: 660, farbe: F.petrolHell },
  { y: 240, titel: 'Pille, Ring, Pflaster', text: 'ebenso sicher – wenn nichts vergessen wird', bis: 560, farbe: F.petrolHell },
  { y: 400, titel: 'Kondom', text: '2 bis 12 von 100, schützt vor Infektionen', bis: 400, farbe: F.leise },
  { y: 560, titel: 'Kalender, „Aufpassen“', text: 'deutlich unsicherer', bis: 190, farbe: F.kupfer },
];

export default function VerhuetungSicherheit() {
  return (
    <Zeichnung
      spiegelbar
      titel="Vier Balken zur Sicherheit, von oben nach unten kürzer: Spirale, Hormonstäbchen und Sterilisation am sichersten; Pille, Ring und Pflaster ebenso sicher, wenn nichts vergessen wird; Kondom mit 2 bis 12 Schwangerschaften je 100 Frauen im Jahr; Kalender und Aufpassen deutlich unsicherer"
    >
      {ZEILEN.map((z, i) => (
        <g key={z.y}>
          <Etikett x={60} y={z.y} farbe={i === 3 ? F.kupferHell : F.linie}>
            {z.titel}
          </Etikett>
          <Unterzeile x={60} y={z.y + 32}>
            {z.text}
          </Unterzeile>
          <path d={`M72 ${z.y + 68} L648 ${z.y + 68}`} stroke={F.petrolDunkel} strokeWidth="24" strokeLinecap="round" />
          <Wachsen d={`M72 ${z.y + 68} L${z.bis - 12} ${z.y + 68}`} farbe={z.farbe} breite={24} ab={0.4 + i * 0.7} dauer={1} />
        </g>
      ))}
    </Zeichnung>
  );
}
