import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { AugeVorn, Tropfflasche, Tropfen } from './augen-teile';

/** Nach der Operation am grauen Star: Tropfen, nicht reiben, Kontrolle, neue Brille. */
export default function GrauerStarDanach() {
  return (
    <Zeichnung titel="Vier Kacheln für die Zeit nach der Operation: Augentropfen nach Plan; hervorgehoben: nicht reiben und nachts die Schutzkappe; Kontrolle beim Augenarzt; nach einigen Wochen oft eine neue Brille">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Augentropfen" unterzeile="genau nach Plan">
        <g transform="translate(0 -18) scale(0.62)">
          <Tropfflasche />
        </g>
        <Tropfen x={0} y={22} h={26} />
        <Tropfen x={0} y={60} h={22} farbe={F.leise} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} warnung etikett="nicht reiben" unterzeile="nachts Schutzkappe">
        <g transform="scale(0.62)">
          <AugeVorn id="grauer-star-danach-auge" />
        </g>
        <Verboten r={70} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Kontrolle" unterzeile="beim Augenarzt">
        <rect x="-62" y="-60" width="124" height="120" rx="12" {...KONTUR} fill={F.petrol} />
        <path d="M-62 -28 L62 -28" stroke={F.linie} strokeWidth="4" />
        <path d="M-34 -74 L-34 -48 M34 -74 L34 -48" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <path className="zeichnung__aufrecht" d="M-26 14 L-6 34 L30 -6" fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="neue Brille" unterzeile="nach einigen Wochen">
        <circle cx="-44" cy="0" r="34" {...KONTUR} fill={F.petrolHell} fillOpacity="0.4" />
        <circle cx="44" cy="0" r="34" {...KONTUR} fill={F.petrolHell} fillOpacity="0.4" />
        <path d="M-10 -4 Q0 -14 10 -4" {...KONTUR} />
        <path d="M-78 -6 L-96 -22 M78 -6 L96 -22" {...KONTUR} />
      </Kachel>
    </Zeichnung>
  );
}
