import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';

/** Was selbst hilft: Bewegung, Dehnen und Wechseldusche, abends keine Genussmittel, feste Schlafzeiten. */
export default function RestlessLegsSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: tagsüber regelmäßig bewegen; dehnen, massieren oder Wechseldusche; abends keinen Alkohol, Kaffee oder Nikotin; feste Schlafzeiten">
      {/* Bewegung: gehende Figur */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Bewegen" unterzeile="tagsüber, regelmäßig">
        <circle cx="6" cy="-62" r="18" {...KONTUR} fill={F.creme} />
        <g fill="none" stroke={F.petrolHell} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 -38 L-6 14" />
          <path d="M-6 14 L-36 66 M-6 14 L22 40 L30 70" />
          <path d="M-2 -28 L-34 0 M-2 -28 L30 -6" />
        </g>
      </Kachel>

      {/* Wechseldusche: Brause mit Tropfen */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Dehnen" unterzeile="massieren, Wechseldusche">
        <path d="M-70 -60 L-20 -60 L-20 -40" fill="none" stroke={F.linie} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-56 -40 L16 -40 L4 -20 L-44 -20 Z" {...KONTUR} fill={F.petrolHell} />
        {[
          [-36, 6, F.kupferHell],
          [-20, 30, F.petrolHell],
          [-4, 6, F.petrolHell],
          [-28, 56, F.kupferHell],
          [-8, 54, F.petrolHell],
        ].map(([x, y, c]) => (
          <path key={`${x}-${y}`} d={`M${x} ${Number(y) - 12} L${Number(x) - 4} ${Number(y) + 6}`} stroke={c as string} strokeWidth="6" strokeLinecap="round" />
        ))}
      </Kachel>

      {/* abends meiden: Tasse durchgestrichen */}
      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Abends meiden" unterzeile="Alkohol, Kaffee, Nikotin">
        <path d="M-34 -26 L30 -26 L24 34 Q22 46 10 46 L-16 46 Q-28 46 -30 34 Z" {...KONTUR} fill={F.creme} />
        <path d="M30 -12 C52 -12 52 22 26 22" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <path d="M-14 -40 Q-6 -52 -14 -64 M6 -40 Q14 -52 6 -64" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <Verboten r={74} />
      </Kachel>

      {/* Schlafrhythmus: Mond */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Schlafrhythmus" unterzeile="feste Bettzeiten">
        <path d="M-10 -64 A58 58 0 1 0 40 36 A46 46 0 1 1 -10 -64 Z" {...KONTUR} fill={F.petrolHell} />
        <circle cx="52" cy="-44" r="7" fill={F.creme} />
        <circle cx="74" cy="-6" r="5" fill={F.creme} />
      </Kachel>
    </Zeichnung>
  );
}
