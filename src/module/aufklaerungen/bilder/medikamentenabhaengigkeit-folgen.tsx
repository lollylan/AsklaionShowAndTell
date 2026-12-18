import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Tablette } from './seele-sprunggelenk-teile';

/** Folgen von Schlaf- und Beruhigungsmitteln im Alter: Stürze, Gedächtnis, Autofahren und die Gefahr zusammen mit Alkohol. */
export default function MedikamentenabhaengigkeitFolgen() {
  return (
    <Zeichnung titel="Vier Kacheln: Stürze, weil man unsicher auf den Beinen ist; das Gedächtnis lässt nach; Autofahren wird unsicher; zusammen mit Alkohol, hervorgehoben, wirken die Mittel gefährlich stark">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Stürze" unterzeile="unsicher auf den Beinen">
        <line x1="-80" y1="62" x2="80" y2="62" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <g transform="rotate(38 10 60)" stroke={F.linie} strokeWidth="9" strokeLinecap="round" fill="none">
          <circle cx="10" cy="-58" r="16" fill={F.petrolHell} strokeWidth="4" />
          <path d="M10 -38 L10 14" />
          <path d="M10 -24 L-22 -6 M10 -24 L42 -8" />
          <path d="M10 14 L-8 58 M10 14 L28 58" />
        </g>
        <path d="M-60 -40 Q-48 -52 -36 -40 M-70 -16 Q-58 -28 -46 -16" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={1.4} etikett="Gedächtnis" unterzeile="lässt nach">
        <path d="M-40 52 L-40 20 Q-62 6 -58 -22 Q-52 -62 -4 -64 Q44 -64 50 -20 Q52 0 62 12 L50 18 L50 38 Q50 50 34 48 L14 46 L14 62" {...KONTUR} fill={F.petrol} />
        <g fill={F.leise} opacity="0.85">
          <circle cx="-22" cy="-24" r="12" />
          <circle cx="4" cy="-32" r="14" />
          <circle cx="24" cy="-16" r="10" />
          <circle cx="-6" cy="-8" r="11" />
        </g>
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={2.2} etikett="Autofahren" unterzeile="Reaktion langsamer">
        <path d="M-66 24 L-66 2 L-42 -2 L-22 -32 L28 -32 L48 -2 L66 4 L66 24 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-16 -24 L-2 -24 L-2 -4 L-30 -4 Z M8 -24 L24 -24 L38 -4 L8 -4 Z" fill={F.creme} />
        <circle cx="-36" cy="28" r="14" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <circle cx="36" cy="28" r="14" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={3} warnung etikett="Mit Alkohol" unterzeile="gefährlich stark">
        <g transform="translate(-34 0)">
          <path d="M-26 -50 L26 -50 Q28 -8 0 2 Q-28 -8 -26 -50 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
          <path d="M0 2 L0 46 M-22 48 L22 48" {...KONTUR} />
        </g>
        <g transform="translate(46 8) scale(0.8)">
          <Tablette />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
