import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Schallfächer von oben (530, 150) mit 28° nach jeder Seite, innen 40, außen 330. */
const FAECHER =
  'M511.2 185.3 L375.2 441.4 A330 330 0 0 0 684.8 441.4 L548.8 185.3 A40 40 0 0 1 511.2 185.3 Z';

/** Links eine Zyste im Gewebe, rechts dieselbe im Ultraschall als schwarzer, glatter Fleck. */
export default function Zysten() {
  return (
    <Zeichnung titel="Links ein Stück Gewebe mit einer Zyste: ein rundes Bläschen mit dünner Wand, gefüllt mit Flüssigkeit. Rechts dieselbe Zyste im Ultraschall: ein runder, glatter, schwarzer Fleck, dahinter ist das Bild etwas heller. Darunter: meist harmlos, oft ein Zufallsbefund">
      <Etikett x={185} y={120} anker="middle">
        Im Gewebe
      </Etikett>
      <rect x="40" y="170" width="290" height="280" rx="36" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <g className="zysten-blase-form">
        <circle cx="185" cy="310" r="82" fill={F.leise} stroke={F.linie} strokeWidth="4" />
        <ellipse cx="160" cy="280" rx="26" ry="16" fill={F.creme} opacity="0.55" />
      </g>
      <Unterzeile x={185} y={320} anker="middle" farbe={F.tief}>
        Flüssigkeit
      </Unterzeile>
      <Zeiger von={[120, 500]} nach={[140, 382]} />
      <Unterzeile x={40} y={524}>
        dünne Wand
      </Unterzeile>

      <Folge ab={0.9}>
        <Etikett x={530} y={120} anker="middle">
          Im Ultraschall
        </Etikett>
        <clipPath id="zysten-faecher">
          <path d={FAECHER} />
        </clipPath>
        <path d={FAECHER} fill="#7d9397" />
        {/* hinter der Zyste kommt mehr Schall an: hellerer Streifen */}
        <path d="M486 320 L574 320 L596 490 L464 490 Z" fill="#b9c9cc" opacity="0.8" clipPath="url(#zysten-faecher)" />
        <circle cx="530" cy="300" r="50" fill="#0c1517" />
        <path d={FAECHER} fill="none" stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Zeiger von={[640, 520]} nach={[560, 336]} />
        <Unterzeile x={700} y={524} anker="end">
          schwarz, rund, glatt
        </Unterzeile>
      </Folge>

      <Folge ab={1.9}>
        <Etikett x={360} y={612} anker="middle" farbe={F.kupferHell}>
          meist harmlos
        </Etikett>
        <Unterzeile x={360} y={648} anker="middle">
          oft ein Zufallsbefund
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
