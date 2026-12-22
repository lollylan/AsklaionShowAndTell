import { F, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Tropfen } from './haut-ausschlag-teile';

/** Mundrose, selbst tun: nur Wasser, Umschläge mit schwarzem Tee, Hut statt Sonnencreme, keine Creme. */
export default function PerioraleDermatitisSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: das Gesicht nur mit lauwarmem Wasser waschen; kühle Umschläge mit schwarzem Tee; Hut und Schatten statt Sonnencreme; hervorgehoben: keine Creme, auch kein Kortison">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Nur Wasser" unterzeile="lauwarm, sanft abtupfen">
        <Tropfen x={0} y={22} r={40} farbe={F.petrolHell} />
        <path d="M-18 30 Q-16 48 2 52" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.2} etikett="Schwarzer Tee" unterzeile="kühl, 10–15 Minuten">
        <path d="M-52 -18 L44 -18 L36 44 Q34 58 20 58 L-28 58 Q-42 58 -44 44 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M44 -4 Q78 -2 74 22 Q70 40 40 38" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <path d="M-10 -18 L-10 -52 L-34 -52" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-54" y="-64" width="22" height="24" rx="3" fill={F.creme} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.9} etikett="Hut und Schatten" unterzeile="statt Sonnencreme">
        <ellipse cx="-10" cy="40" rx="78" ry="16" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-56 38 Q-56 -22 -10 -22 Q36 -22 36 38 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-55 24 L35 24" stroke={F.linie} strokeWidth="4" />
        <circle cx="68" cy="-48" r="16" fill={F.kupferHell} />
        <path d="M68 -78 L68 -72 M92 -72 L88 -67 M98 -48 L92 -48 M44 -72 L48 -67 M92 -24 L88 -29" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.6} warnung etikett="Keine Creme" unterzeile="auch kein Kortison">
        <g transform="rotate(-28)">
          <path d="M-58 -22 L30 -26 L30 26 L-58 22 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
          <rect x="30" y="-12" width="16" height="24" fill={F.linie} />
          <rect x="46" y="-16" width="18" height="32" rx="4" fill={F.leise} />
        </g>
        <Verboten r={74} />
      </Kachel>
    </Zeichnung>
  );
}
