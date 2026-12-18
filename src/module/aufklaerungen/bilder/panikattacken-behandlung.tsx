import { F, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';
import { Tablette } from './seele-sprunggelenk-teile';

/** Was bei Panikattacken hilft: Verhaltenstherapie, Antidepressiva, Ausdauersport – Beruhigungsmittel nicht auf Dauer. */
export default function PanikattackenBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: Verhaltenstherapie, um sich der Angst zu stellen; Antidepressiva, die nicht abhängig machen; Ausdauersport baut Stress ab; Beruhigungsmittel, hervorgehoben und durchgestrichen, sind keine Dauerlösung">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Verhaltenstherapie" unterzeile="der Angst stellen">
        <path d="M-70 -50 H10 Q24 -50 24 -36 V-4 Q24 10 10 10 H-36 L-54 28 V10 H-70 Q-84 10 -84 -4 V-36 Q-84 -50 -70 -50 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M70 -14 H0 Q-14 -14 -14 0 V30 Q-14 44 0 44 H44 L60 62 V44 H70 Q84 44 84 30 V0 Q84 -14 70 -14 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={1.4} etikett="Antidepressiva" unterzeile="machen nicht abhängig">
        <Tablette farbe={F.petrolHell} />
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={2.2} etikett="Ausdauersport" unterzeile="baut Stress ab">
        <g stroke={F.linie} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <circle cx="12" cy="-58" r="16" fill={F.petrolHell} strokeWidth="4" />
          <path d="M6 -38 L-6 8" />
          <path d="M2 -26 L-30 -12 M2 -26 L30 -6" />
          <path d="M-6 8 L-34 30 L-50 24 M-6 8 L22 32 L20 58" />
        </g>
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={3} warnung etikett="Beruhigungsmittel" unterzeile="keine Dauerlösung">
        <Tablette />
        <Verboten r={62} />
      </Kachel>
    </Zeichnung>
  );
}
