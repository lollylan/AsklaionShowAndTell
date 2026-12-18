import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Herz } from './stoffwechsel-blut-teile';

/** Woran man Blutarmut merkt: müde, blass, außer Atem, Herzklopfen. */
export default function BlutarmutBeschwerden() {
  return (
    <Zeichnung titel="Vier Kacheln: müde und schwach, eine fast leere Batterie; blass an Lippen und Nägeln; schnell außer Atem auf der Treppe; Herzklopfen mit schnellem Puls">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Müde" unterzeile="schwach, erschöpft">
        <rect x="-70" y="-36" width="128" height="72" rx="12" fill="none" stroke={F.linie} strokeWidth="5" />
        <rect x="58" y="-16" width="14" height="32" rx="4" fill={F.linie} />
        <rect x="-60" y="-26" width="28" height="52" rx="5" fill={F.kupfer} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Blass" unterzeile="Lippen, Nägel">
        {/* blasses Gesicht */}
        <circle r="62" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <circle cx="-22" cy="-12" r="6" fill={F.petrolDunkel} />
        <circle cx="22" cy="-12" r="6" fill={F.petrolDunkel} />
        <path d="M-22 26 Q0 36 22 26" {...KONTUR} stroke={F.kupferHell} strokeWidth="5" />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Außer Atem" unterzeile="bei Belastung">
        {/* Treppe mit Atemwölkchen */}
        <path d="M-84 60 L-84 30 L-40 30 L-40 0 L4 0 L4 -30 L48 -30 L48 60 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M56 -60 Q72 -72 84 -60 M60 -40 Q76 -52 88 -40" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Herzklopfen" unterzeile="schneller Puls">
        <g className="blutarmut-beschwerden-herz-form">
          <Herz />
        </g>
        <path d="M-84 -50 L-70 -62 M84 -50 L70 -62 M-88 -20 L-72 -24 M88 -20 L72 -24" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
