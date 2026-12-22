import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Notfallverhütung auf dem Zeitstrahl: Tage nach dem ungeschützten Sex. Levonorgestrel bis
// drei Tage, Ulipristalacetat und Kupferspirale bis fünf Tage.

const X0 = 80;
const TAG = 112;

const ZEILEN: { y: number; titel: string; text: string; tage: number; farbe: string }[] = [
  { y: 190, titel: 'Pille danach: Levonorgestrel', text: 'bis 3 Tage', tage: 3, farbe: F.petrolHell },
  { y: 330, titel: 'Pille danach: Ulipristalacetat', text: 'bis 5 Tage', tage: 5, farbe: F.petrolHell },
  { y: 470, titel: 'Kupferspirale', text: 'bis 5 Tage, in der Frauenarztpraxis', tage: 5, farbe: F.leise },
];

export default function VerhuetungNotfall() {
  return (
    <Zeichnung titel="Zeitstrahl über fünf Tage nach dem ungeschützten Sex: Die Pille danach mit Levonorgestrel wirkt bis drei Tage, mit Ulipristalacetat bis fünf Tage, die Kupferspirale kann bis fünf Tage danach eingesetzt werden. Je früher, desto sicherer">
      <Etikett x={60} y={80} farbe={F.kupferHell}>
        Je früher, desto sicherer
      </Etikett>
      <Unterzeile x={60} y={112}>
        am besten in den ersten 12 Stunden
      </Unterzeile>

      {ZEILEN.map((z, i) => (
        <g key={z.y}>
          <Etikett x={60} y={z.y}>
            {z.titel}
          </Etikett>
          <Wachsen d={`M${X0} ${z.y + 34} L${X0 + z.tage * TAG - 10} ${z.y + 34}`} farbe={z.farbe} breite={22} ab={0.5 + i * 0.9} dauer={1.2} />
          <Unterzeile x={60} y={z.y + 78}>
            {z.text}
          </Unterzeile>
        </g>
      ))}

      {/* Zeitachse */}
      <path d={`M${X0} 610 L${X0 + 5 * TAG} 610`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((t) => (
        <g key={t}>
          <path d={`M${X0 + t * TAG} 598 L${X0 + t * TAG} 622`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
          {t > 0 && (
            <Unterzeile x={X0 + t * TAG} y={656} anker="middle">
              {t}
            </Unterzeile>
          )}
        </g>
      ))}
      <circle cx={X0} cy={610} r="11" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <Unterzeile x={X0} y={656} anker="middle" farbe={F.kupferHell}>
        Sex
      </Unterzeile>
      <Unterzeile x={680} y={694} anker="end">
        Tage danach
      </Unterzeile>
    </Zeichnung>
  );
}
