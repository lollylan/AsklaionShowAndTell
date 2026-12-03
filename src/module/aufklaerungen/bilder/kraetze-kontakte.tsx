import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Alle Kontaktpersonen gleichzeitig: ein Haus mit vier Menschen, jeder mit Häkchen; darunter
// ein Kalenderblatt – alle am selben Tag. Unten links Kita/Schule Bescheid geben.

const MENSCHEN: { x: number; s: number }[] = [
  { x: 150, s: 0.42 },
  { x: 270, s: 0.42 },
  { x: 390, s: 0.3 },
  { x: 490, s: 0.26 },
];
const BODEN = 440;

function Haken({ x, y }: { x: number; y: number }) {
  return (
    <g className="zeichnung__aufrecht">
      <circle cx={x} cy={y} r="22" fill={F.kupfer} />
      <path d={`M${x - 11} ${y + 1} L${x - 3} ${y + 10} L${x + 12} ${y - 9}`} {...KONTUR} strokeWidth="5" />
    </g>
  );
}

export default function KraetzeKontakte() {
  return (
    <Zeichnung titel="Ein Haus mit vier Menschen, Erwachsene und Kinder, alle mit Häkchen: Alle engen Kontaktpersonen werden mitbehandelt, auch ohne Juckreiz, und zwar am selben Tag.">
      {/* Haus */}
      <path d="M60 230 L330 70 L600 230" {...KONTUR} strokeWidth="6" />
      <path d="M90 214 L90 460 L570 460 L570 214" {...KONTUR} />

      {MENSCHEN.map(({ x, s }, i) => {
        // Körper ist 690 hoch (Füße bei y ≈ 690); Füße auf den Boden stellen
        const oben = BODEN - 690 * s;
        return (
          <g key={x}>
            <g transform={`translate(${x - 250 * s} ${oben}) scale(${s})`}>
              <Koerper praefix={`kraetze-kontakte-${i}`} />
            </g>
            <Haken x={x + 40 * (s / 0.42)} y={oben + 40 * s} />
          </g>
        );
      })}

      {/* Kalenderblatt: am selben Tag */}
      <rect x="86" y="544" width="60" height="58" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <rect x="86" y="544" width="60" height="18" rx="6" fill={F.kupfer} />
      <path d="M100 538 L100 552 M132 538 L132 552" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <Etikett x={170} y={572} farbe={F.kupferHell}>
        Alle am selben Tag
      </Etikett>
      <Unterzeile x={170} y={602}>
        auch wer nicht juckt
      </Unterzeile>

      <Etikett x={90} y={672}>
        Kind betroffen?
      </Etikett>
      <Unterzeile x={300} y={672}>
        Kita oder Schule Bescheid geben
      </Unterzeile>
    </Zeichnung>
  );
}
