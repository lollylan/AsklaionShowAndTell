import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { AugeVorn, Tropfflasche, Tropfen } from './augen-teile';

/** Grüner Star: Tropfen täglich, Kontrollen, Familie untersuchen lassen; der Glaukomanfall als Notfall. */
export default function GruenerStarSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: Tropfen jeden Tag, auch ohne Beschwerden; regelmäßig zur Kontrolle beim Augenarzt; Verwandte sollten sich untersuchen lassen; hervorgehoben: ein rotes, hartes, schmerzendes Auge ist ein Notfall">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Tropfen" unterzeile="auch ohne Beschwerden">
        <g transform="translate(0 -18) scale(0.62)">
          <Tropfflasche />
        </g>
        <Tropfen x={0} y={22} h={26} />
        <Tropfen x={0} y={60} h={22} farbe={F.leise} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Kontrolle" unterzeile="beim Augenarzt">
        <rect x="-62" y="-60" width="124" height="120" rx="12" {...KONTUR} fill={F.petrol} />
        <path d="M-62 -28 L62 -28" stroke={F.linie} strokeWidth="4" />
        <path d="M-34 -74 L-34 -48 M34 -74 L34 -48" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <path className="zeichnung__aufrecht" d="M-26 14 L-6 34 L30 -6" fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Familie" unterzeile="Verwandte untersuchen">
        {[-56, 0, 56].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i === 1 ? -6 : 8}) scale(${i === 1 ? 1.15 : 0.95})`}>
            <circle cx="0" cy="-34" r="18" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
            <path d="M-26 40 L-26 6 Q-26 -10 0 -10 Q26 -10 26 6 L26 40 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
          </g>
        ))}
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="rotes, hartes Auge" unterzeile="sofort in die Augenklinik">
        <g transform="translate(0 -4) scale(0.72)">
          <AugeVorn id="gruener-star-selbst-auge" rot />
        </g>
        <g stroke={F.kupfer} strokeWidth="5" strokeLinecap="round">
          <path d="M-96 -46 L-82 -36 M0 -78 L0 -60 M96 -46 L82 -36" />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
