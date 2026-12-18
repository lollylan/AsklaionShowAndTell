import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Glied, Spritze } from './hand-herz-teile';
import { Kachel } from './kacheln-teile';

/** Kleines Stück Hohlhand als abgerundete Fläche um (0, 0). */
function Handstueck() {
  return <rect x="-74" y="-46" width="148" height="112" rx="30" {...KONTUR} fill={F.petrolHell} />;
}

/** Behandlungen der Dupuytren-Krankheit: Bestrahlung früh, Nadel, Operation, danach Schiene und Übungen. */
export default function DupuytrenBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: Bestrahlung im Frühstadium, wenn nur Knoten da sind; Nadel, mit der der Strang durchtrennt wird; Operation, bei der das kranke Gewebe entfernt wird; danach Schiene und Handtherapie">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Bestrahlung" unterzeile="im Frühstadium">
        <Handstueck />
        <circle cx="0" cy="22" r="18" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <Pfeil d="M-60 -80 L-16 0" farbe={F.kupferHell} breite={4} />
        <Pfeil d="M0 -88 L0 -6" farbe={F.kupferHell} breite={4} />
        <Pfeil d="M60 -80 L16 0" farbe={F.kupferHell} breite={4} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Nadel" unterzeile="Strang durchtrennen">
        <Handstueck />
        <path d="M0 60 V20 M0 2 V-46" stroke={F.kupfer} strokeWidth="14" strokeLinecap="round" />
        <g transform="translate(-14 8) rotate(-28) scale(0.7)">
          <Spritze inhalt={F.petrolHell} />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Operation" unterzeile="Gewebe entfernen">
        <Handstueck />
        <path d="M-10 58 L18 30 L-18 4 L18 -22 L-10 -44" fill="none" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 8" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Schiene" unterzeile="danach Handtherapie">
        <rect x="-96" y="34" width="190" height="16" rx="6" fill={F.leise} />
        <Glied d="M30 18 L84 18" breite={26} />
        <Glied d="M-86 8 L36 8" breite={46} />
        <rect x="-50" y="-22" width="18" height="62" rx="4" fill={F.creme} opacity="0.85" />
        <rect x="40" y="-6" width="16" height="46" rx="4" fill={F.creme} opacity="0.85" />
      </Kachel>
    </Zeichnung>
  );
}
