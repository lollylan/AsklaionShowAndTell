import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vier typische Beschwerden bei Long COVID; der Crash nach Anstrengung ist hervorgehoben. */
export default function LongCovidBeschwerden() {
  return (
    <Zeichnung titel="Vier Kacheln: Erschöpfung, Schlaf hilft nicht; Gehirnnebel mit Konzentrations- und Gedächtnisproblemen; Herz und Atem mit Herzrasen und Luftnot; hervorgehoben: der Crash, verzögert nach Belastung">
      {/* Erschöpfung: fast leerer Akku */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Erschöpfung" unterzeile="Schlaf hilft nicht">
        <rect x="-80" y="-36" width="150" height="76" rx="12" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="70" y="-14" width="14" height="32" rx="4" fill={F.linie} />
        <rect x="-70" y="-26" width="26" height="56" rx="5" fill={F.kupfer} />
      </Kachel>

      {/* Gehirnnebel: Kopf mit Wolke */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Gehirnnebel" unterzeile="Konzentration, Gedächtnis">
        <path
          d="M-40 70 L-40 40 C-70 26 -78 -6 -74 -30 C-68 -66 -36 -84 0 -84 C40 -84 64 -58 62 -26 L74 -2 L62 4 L64 22 C64 34 54 38 42 36 L38 70"
          {...KONTUR}
          fill={F.petrol}
        />
        <path
          d="M-46 -24 Q-48 -46 -26 -48 Q-20 -66 2 -62 Q22 -72 34 -54 Q54 -52 50 -32 Q58 -14 38 -8 L-34 -8 Q-54 -10 -46 -24 Z"
          fill={F.leise}
          stroke={F.linie}
          strokeWidth="3"
          opacity="0.85"
        />
      </Kachel>

      {/* Herz und Atem: Herz mit Pulskurve */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Herz und Atem" unterzeile="Herzrasen, Luftnot">
        <path d="M0 60 C-60 20 -84 -10 -70 -42 C-58 -70 -20 -70 0 -40 C20 -70 58 -70 70 -42 C84 -10 60 20 0 60 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-76 -6 L-34 -6 L-24 -32 L-12 18 L0 -44 L12 22 L22 -6 L76 -6" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      {/* Crash: Linie stürzt nach der Anstrengung ab */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Crash" unterzeile="verzögert nach Belastung">
        <path d="M-90 50 L90 50" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <rect x="-70" y="0" width="30" height="50" rx="4" fill={F.kupferHell} />
        <path d="M-90 -40 L-10 -40 Q10 -40 20 0 Q28 34 50 34 L90 34" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
