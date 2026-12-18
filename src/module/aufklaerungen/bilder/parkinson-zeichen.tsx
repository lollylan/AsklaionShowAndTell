import { F, KONTUR, Wachsen, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

// Schrift, die zum Zeilenende immer kleiner wird (Mikrographie).
const SCHRIFT = (() => {
  let d = 'M-100 0';
  let x = -100;
  for (let i = 0; i < 12; i++) {
    const a = 40 - i * 3.2;
    const b = 22 - i * 1.1;
    d += ` Q${x + b / 4} ${-a} ${x + b / 2} 0 Q${x + (b * 3) / 4} ${a * 0.4} ${x + b} 0`;
    x += b;
  }
  return d;
})();

/** Die Hauptzeichen von Parkinson in vier Kacheln. */
export default function ParkinsonZeichen() {
  return (
    <Zeichnung titel="Vier Kacheln mit den Zeichen von Parkinson: die Hand zittert in Ruhe; kleine, trippelnde Schritte; die Schrift wird immer kleiner; leise Stimme und wenig Mimik">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Zittern" unterzeile="vor allem in Ruhe">
        <g className="parkinson-zeichen-hand-form">
          <rect x="-46" y="-6" width="92" height="76" rx="22" {...KONTUR} fill={F.petrol} />
          {[-46, -22, 2, 26].map((x, i) => (
            <rect key={x} x={x} y={[-62, -76, -70, -52][i]} width="20" height={[66, 80, 74, 56][i]} rx="10" {...KONTUR} strokeWidth="3" fill={F.petrol} />
          ))}
          <path d="M-46 40 Q-74 26 -76 0 Q-76 -12 -64 -12 Q-54 -10 -50 6" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        </g>
        <path d="M-92 -30 Q-104 0 -92 30 M92 -30 Q104 0 92 30" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Kleine Schritte" unterzeile="Arme schwingen kaum">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse
            key={i}
            cx={-80 + i * 32}
            cy={i % 2 ? 26 : -4}
            rx="15"
            ry="10"
            fill={i > 2 ? F.kupferHell : F.petrolHell}
            stroke={F.linie}
            strokeWidth="2.5"
          />
        ))}
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Kleine Schrift" unterzeile="wird immer kleiner">
        <Wachsen d={SCHRIFT} farbe={F.linie} breite={4} dauer={2.4} ab={2.4} />
        <path d="M-100 40 L100 40" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Leise Stimme" unterzeile="wenig Mimik">
        <ellipse cx="-30" cy="0" rx="48" ry="60" {...KONTUR} fill={F.petrol} />
        <path d="M-50 -16 L-38 -16 M-22 -16 L-10 -16" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <path d="M-46 26 L-14 26" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <path d="M34 10 Q42 22 34 34" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        <path d="M48 2 Q60 22 48 42" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" opacity="0.5" strokeDasharray="4 6" />
      </Kachel>
    </Zeichnung>
  );
}
