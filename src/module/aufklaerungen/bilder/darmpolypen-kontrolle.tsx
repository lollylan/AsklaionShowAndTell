import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Abstand bis zur nächsten Darmspiegelung nach dem Befund, als Balken auf einer Achse von
// 0 bis 10 Jahren (S3-Leitlinie Kolorektales Karzinom, Fassung 2025, vereinfacht). Der kräftige
// Teil reicht bis zum frühesten, der blasse bis zum spätesten Zeitpunkt.

const START = 60;
const JAHR = 60;

interface Zeile {
  befund: string;
  abstand: string;
  von: number;
  bis: number;
  farbe: string;
}

const ZEILEN: Zeile[] = [
  { befund: 'Kein Adenom', abstand: '10 Jahre', von: 10, bis: 10, farbe: F.petrolHell },
  { befund: '1–2 kleine Adenome', abstand: '7–10 Jahre', von: 7, bis: 10, farbe: F.petrolHell },
  { befund: '3–4 kleine Adenome', abstand: '3–5 Jahre', von: 3, bis: 5, farbe: F.kupferHell },
  { befund: 'Ab 1 cm oder auffällig', abstand: '3 Jahre', von: 3, bis: 3, farbe: F.kupfer },
  { befund: 'In Teilen abgetragen', abstand: '6 Monate', von: 0.5, bis: 0.5, farbe: F.kupfer },
];

export default function DarmpolypenKontrolle() {
  return (
    <Zeichnung spiegelbar titel="Abstand bis zur nächsten Darmspiegelung als Balken: ohne Adenom zehn Jahre, bei ein bis zwei kleinen Adenomen sieben bis zehn Jahre, bei drei bis vier kleinen Adenomen drei bis fünf Jahre, bei einem Adenom ab einem Zentimeter oder auffälligem Gewebe drei Jahre, nach Abtragung in Teilen sechs Monate.">
      <Etikett x={360} y={58} anker="middle">
        Nächste Darmspiegelung nach …
      </Etikett>

      {ZEILEN.map((z, i) => {
        const y = 128 + i * 106;
        return (
          <g key={z.befund}>
            <Unterzeile x={START} y={y} farbe={F.linie}>
              {z.befund}
            </Unterzeile>
            <Etikett x={START + 10 * JAHR} y={y} anker="end" farbe={i >= 2 ? F.kupferHell : F.linie}>
              {z.abstand}
            </Etikett>
            <rect x={START} y={y + 16} width={10 * JAHR} height="26" rx="6" fill={F.tief} />
            {z.bis > z.von && (
              <rect x={START} y={y + 16} width={z.bis * JAHR} height="26" rx="6" fill={z.farbe} opacity="0.5" />
            )}
            <Wachsen
              d={`M${START} ${y + 29} L${START + z.von * JAHR} ${y + 29}`}
              farbe={z.farbe}
              breite={26}
              kappe="butt"
              ab={0.4 + i * 0.7}
              dauer={1.2}
            />
          </g>
        );
      })}

      {[0, 5, 10].map((j) => (
        <g key={j}>
          <path d={`M${START + j * JAHR} 650 L${START + j * JAHR} 662`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
          <Unterzeile x={START + j * JAHR} y={692} anker="middle">
            {j === 0 ? 'heute' : `${j} Jahre`}
          </Unterzeile>
        </g>
      ))}
      <path d={`M${START} 650 L${START + 10 * JAHR} 650`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
    </Zeichnung>
  );
}
