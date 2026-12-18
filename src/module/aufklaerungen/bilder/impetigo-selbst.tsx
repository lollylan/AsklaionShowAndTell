import { F, KONTUR, Zeichnung } from './bausteine';
import { Hand, Handtuch, Tropfen } from './haut-infekte-teile';
import { Kachel } from './kacheln-teile';

/** Hygiene bei Borkenflechte in vier Kacheln. */
export default function ImpetigoSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: oft und gründlich Hände waschen; Fingernägel kurz halten und nicht kratzen; ein eigenes Handtuch, bei 60 Grad waschen; die Stellen nicht berühren und locker abdecken">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Hände waschen" unterzeile="oft und gründlich">
        <g transform="translate(-14 6) scale(0.9)">
          <Hand />
        </g>
        <Tropfen x={56} y={-50} />
        <Tropfen x={70} y={-8} r={7} />
        <Tropfen x={52} y={30} r={8} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Nägel kurz" unterzeile="nicht kratzen">
        <rect x="-30" y="-70" width="60" height="140" rx="30" {...KONTUR} fill={F.creme} />
        <path d="M-20 -48 Q-20 -64 0 -64 Q20 -64 20 -48 L20 -24 L-20 -24 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="eigenes Handtuch" unterzeile="bei 60 Grad waschen">
        <Handtuch />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="abdecken" unterzeile="Stellen nicht berühren">
        <rect x="-80" y="-30" width="160" height="70" rx="20" {...KONTUR} fill={F.creme} />
        <rect x="-34" y="-24" width="68" height="58" rx="8" fill={F.kupferHell} opacity="0.7" />
        <g fill={F.leise}>
          <circle cx="-58" cy="-4" r="3" />
          <circle cx="-58" cy="14" r="3" />
          <circle cx="58" cy="-4" r="3" />
          <circle cx="58" cy="14" r="3" />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
