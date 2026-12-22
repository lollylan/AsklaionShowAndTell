import { F, KONTUR, Zeichnung } from './bausteine';
import { Glied } from './hand-herz-teile';
import { Kachel, Verboten } from './kacheln-teile';

/** Kühlbeutel mit Eiswürfeln, um (0, 0). */
export function Kuehlbeutel() {
  return (
    <g>
      <rect x="-70" y="-40" width="140" height="92" rx="22" {...KONTUR} fill={F.petrolHell} />
      <rect x="-22" y="-62" width="44" height="24" rx="8" {...KONTUR} fill={F.leise} />
      <g fill="none" stroke={F.linie} strokeWidth="3" strokeLinejoin="round">
        <rect x="-44" y="-16" width="30" height="30" rx="5" />
        <rect x="6" y="-22" width="30" height="30" rx="5" />
        <rect x="-16" y="12" width="30" height="30" rx="5" />
      </g>
    </g>
  );
}

/** Fahrrad von der Seite, um (0, 0). */
export function Fahrrad() {
  return (
    <g {...KONTUR}>
      <circle cx="-52" cy="26" r="34" />
      <circle cx="52" cy="26" r="34" />
      <path d="M-52 26 L-18 -30 L34 -30 L52 26 M-18 -30 L4 26 L-52 26 M4 26 L34 -30" />
      <path d="M-28 -44 H-6 M-18 -30 V-44 M34 -30 L28 -56 H46" />
    </g>
  );
}

/** Was beim Meniskusschaden selbst hilft. */
export default function MeniskusschadenSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: nach einer frischen Verletzung kühlen und hochlegen; in Bewegung bleiben, zum Beispiel Rad fahren; nicht tief hocken, solange es schmerzt; jeden Tag üben">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="kühlen, hochlegen" unterzeile="nach frischer Verletzung">
        <Kuehlbeutel />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="in Bewegung bleiben" unterzeile="Rad, Schwimmen, Gehen">
        <Fahrrad />
      </Kachel>

      {/* tiefe Hocke, durchgestrichen */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="nicht tief hocken" unterzeile="solange es schmerzt">
        <circle cx="-4" cy="-44" r="15" {...KONTUR} fill={F.petrolHell} />
        <Glied d="M-8 -20 L-22 30 L24 6 L14 52 L36 52" breite={16} />
        <Verboten r={72} />
      </Kachel>

      {/* Kalender mit Häkchen */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="jeden Tag üben" unterzeile="ohne starken Schmerz">
        <rect x="-62" y="-50" width="124" height="108" rx="12" {...KONTUR} fill={F.petrol} />
        <path d="M-62 -18 H62 M-30 -64 V-40 M30 -64 V-40" {...KONTUR} />
        <path className="zeichnung__aufrecht" d="M-28 18 L-6 40 L32 -2" fill="none" stroke={F.kupferHell} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>
    </Zeichnung>
  );
}
