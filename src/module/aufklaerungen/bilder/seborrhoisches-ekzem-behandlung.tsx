import { F, KONTUR, Zeichnung } from './bausteine';
import { Flasche, Hefe } from './haut-flecken-teile';
import { Tropfen, Tube } from './haut-infekte-teile';
import { Kachel } from './kacheln-teile';

/** Behandlung: Pilzshampoo für die Kopfhaut, Pilzcreme für Gesicht und Brust, kurz mildes Kortison, Kopfgneis beim Baby mit Öl. */
export default function SeborrhoischesEkzemBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: Pilzshampoo für die Kopfhaut, zwei- bis dreimal pro Woche; Pilzcreme für Gesicht und Brust; mildes Kortison nur für wenige Tage; beim Baby den Kopfgneis mit Öl einweichen">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Pilzshampoo" unterzeile="2–3 × pro Woche">
        <g transform="translate(-20 0) scale(0.85)">
          <Flasche />
        </g>
        <Hefe x={52} y={-30} />
        <line x1="34" y1="-52" x2="78" y2="-8" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.2} etikett="Pilzcreme" unterzeile="Gesicht und Brust">
        <g transform="translate(-10 0)">
          <Tube />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.9} etikett="mildes Kortison" unterzeile="nur wenige Tage">
        <g transform="translate(-34 10) scale(0.8)">
          <Tube farbe={F.leise} />
        </g>
        <g transform="translate(62 -34)">
          <circle cx="0" cy="0" r="30" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
          <path d="M0 0 L0 -20 A20 20 0 0 1 17 -10 Z" fill={F.kupferHell} />
          <path d="M0 0 L0 -20 M0 0 L14 8" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.6} etikett="Baby: Kopfgneis" unterzeile="mit Öl einweichen">
        <g transform="translate(-14 8)">
          <circle cx="0" cy="0" r="58" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <path d="M-46 -30 Q0 -68 46 -30 Q20 -44 0 -44 Q-20 -44 -46 -30 Z" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="-18" cy="6" r="5" fill={F.tief} />
          <circle cx="18" cy="6" r="5" fill={F.tief} />
          <path d="M-12 30 Q0 38 12 30" {...KONTUR} stroke={F.tief} strokeWidth="3" />
        </g>
        <Tropfen x={72} y={-52} r={12} farbe={F.kupferHell} />
      </Kachel>
    </Zeichnung>
  );
}
