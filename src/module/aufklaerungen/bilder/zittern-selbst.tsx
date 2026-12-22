import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Stielglas, Tasse } from './nerven-weitere-teile';

/** Was bei Zittern im Alltag hilft, in vier Kacheln. */
export default function ZitternSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln mit Hilfen bei Zittern: weniger Kaffee, Tee und Energydrinks; eine schwere, nur halb gefüllte Tasse mit Strohhalm; die Ellenbogen aufstützen; kein Alkohol gegen das Zittern">
      <Kachel spalte={0} zeile={0} ab={0.5} etikett="Weniger Kaffee" unterzeile="auch Tee, Energydrinks">
        <g transform="translate(-30 6)">
          <Tasse />
        </g>
        <Pfeil d="M84 -50 L84 44" farbe={F.kupferHell} breite={7} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.1} etikett="Schwere Tasse" unterzeile="halb voll, Strohhalm">
        <path d="M-6 30 L24 -84 L52 -84" {...KONTUR} stroke={F.kupferHell} strokeWidth="7" />
        <g transform="translate(-6 10) scale(1.1)">
          <Tasse fuellung={0.45} />
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={1.7} etikett="Aufstützen" unterzeile="Ellenbogen auf den Tisch">
        <path d="M-100 52 L100 52" {...KONTUR} strokeWidth="6" />
        {/* Unterarm mit Hand, Ellenbogen auf dem Tisch */}
        <path d="M-58 38 L26 -46" stroke={F.linie} strokeWidth="40" strokeLinecap="round" />
        <path d="M-58 38 L26 -46" stroke={F.petrolHell} strokeWidth="32" strokeLinecap="round" />
        <circle cx="42" cy="-60" r="24" {...KONTUR} fill={F.petrolHell} />
        <circle cx="-58" cy="38" r="9" fill={F.kupfer} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.3} warnung etikett="Kein Alkohol" unterzeile="danach zittert es mehr">
        <g transform="translate(0 8)">
          <Stielglas />
        </g>
        <g transform="translate(0 -6)">
          <Verboten r={70} />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
