import { F, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Glas, Spritze } from './stoffwechsel-blut-teile';

/** Selbst schützen: impfen, Kondome, Rasierer und Zahnbürste nicht teilen, kein Alkohol. */
export default function HepatitisSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: gegen Hepatitis B impfen lassen; Kondome beim Sex; hervorgehoben: Rasierer und Zahnbürste nicht teilen; kein Alkohol, um die Leber zu schonen">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Impfen" unterzeile="gegen Hepatitis B">
        <g transform="rotate(-35)">
          <Spritze />
        </g>
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Kondome" unterzeile="beim Sex">
        {/* Päckchen mit Ring */}
        <rect x="-62" y="-62" width="124" height="124" rx="14" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-62 -40 L-52 -50 L-42 -40 L-32 -50 L-22 -40 L-12 -50 L-2 -40 L8 -50 L18 -40 L28 -50 L38 -40 L48 -50 L62 -40" fill="none" stroke={F.leise} strokeWidth="2.5" />
        <circle r="34" fill="none" stroke={F.creme} strokeWidth="6" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Nicht teilen" unterzeile="Rasierer, Zahnbürste">
        {/* Zahnbürste */}
        <g transform="rotate(-30)">
          <rect x="-70" y="-7" width="110" height="14" rx="7" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <rect x="34" y="-24" width="36" height="17" rx="3" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        </g>
        <Verboten />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Kein Alkohol" unterzeile="schont die Leber">
        <Glas />
        <Verboten />
      </Kachel>
    </Zeichnung>
  );
}
