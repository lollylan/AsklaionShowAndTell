import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vorbeugen: Nase pflegen, feuchte Luft, sanft schnäuzen; Gerinnungshemmer nicht selbst absetzen. */
export default function NasenblutenVorbeugen() {
  return (
    <Zeichnung titel="Vier Kacheln: die Nase mit Salbe oder Meerwasserspray pflegen; lüften und für feuchte Luft sorgen; sanft schnäuzen und nicht bohren; hervorgehoben: Gerinnungshemmer nicht selbst absetzen">
      {/* Nasenspray */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Nase pflegen" unterzeile="Salbe, Meerwasserspray">
        <rect x="-36" y="-10" width="72" height="84" rx="14" {...KONTUR} fill={F.petrolHell} />
        <rect x="-22" y="-30" width="44" height="20" rx="4" {...KONTUR} fill={F.petrol} />
        <path d="M-12 -30 L-8 -70 L8 -70 L12 -30 Z" {...KONTUR} fill={F.creme} />
        <circle cx="-28" cy="-80" r="4" fill={F.leise} />
        <circle cx="0" cy="-90" r="4" fill={F.leise} />
        <circle cx="28" cy="-80" r="4" fill={F.leise} />
      </Kachel>

      {/* feuchte Luft: Tropfen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Feuchte Luft" unterzeile="lüften, befeuchten">
        {[
          [-44, -10, 1],
          [8, -40, 1.2],
          [50, 10, 0.9],
        ].map(([x, y, s]) => (
          <path
            key={`${x}-${y}`}
            transform={`translate(${x} ${y}) scale(${s})`}
            d="M0 -40 C0 -40 -28 -4 -28 14 A28 28 0 0 0 28 14 C28 -4 0 -40 0 -40 Z"
            {...KONTUR}
            fill={F.petrolHell}
          />
        ))}
      </Kachel>

      {/* Taschentuch */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Sanft schnäuzen" unterzeile="nicht bohren">
        <path d="M-64 -56 L56 -66 L66 52 L-54 62 Z" {...KONTUR} fill={F.creme} />
        <path d="M-60 -2 L62 -8 M-4 -60 L6 58" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </Kachel>

      {/* Gerinnungshemmer: Tablette */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Gerinnungshemmer" unterzeile="nicht selbst absetzen">
        <g transform="rotate(-30)">
          <path d="M-70 -26 L0 -26 L0 26 L-70 26 A26 26 0 0 1 -70 -26 Z" {...KONTUR} fill={F.kupfer} />
          <path d="M0 -26 L70 -26 A26 26 0 0 1 70 26 L0 26 Z" {...KONTUR} fill={F.creme} />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
