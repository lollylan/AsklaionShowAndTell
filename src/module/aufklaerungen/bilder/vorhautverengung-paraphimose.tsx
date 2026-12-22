import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Haken, Uhr } from './kinder-mann-frau-teile';
import { Glied } from './mann-teile';

/** Paraphimose: Die Vorhaut sitzt als geschwollener Kragen hinter der Eichel fest. */
export default function VorhautverengungParaphimose() {
  return (
    <Zeichnung titel="Paraphimose von der Seite: Die zurückgezogene Vorhaut sitzt als geschwollener Kragen hinter der Eichel fest, ein enger Ring schnürt ein, die Eichel ist geschwollen. Darunter: Notfall, sofort kommen. Zum Vorbeugen die Vorhaut immer wieder nach vorn schieben">
      <g transform="translate(70 210)">
        <Glied art="klemmt" />
      </g>
      <g className="vorhautverengung-paraphimose-schmerz" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round">
        <path d="M596 178 L622 162" />
        <path d="M604 210 L634 210" />
        <path d="M596 242 L622 258" />
      </g>
      <Folge ab={0.8}>
        <Unterzeile x={70} y={80} farbe={F.kupferHell}>
          enger Ring schnürt ein
        </Unterzeile>
        <Zeiger von={[250, 92]} nach={[318, 148]} />
        <Unterzeile x={650} y={80} anker="end">
          Eichel geschwollen
        </Unterzeile>
        <Zeiger von={[560, 92]} nach={[510, 170]} />
        <Unterzeile x={360} y={352} anker="middle">
          Vorhaut klemmt hinter der Eichel
        </Unterzeile>
      </Folge>

      <Folge ab={2}>
        <rect x="60" y="400" width="600" height="124" rx="26" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="4" />
        <g transform="translate(140 462)">
          <Uhr r={40} />
        </g>
        <Etikett x={210} y={452} farbe={F.kupferHell}>
          Notfall
        </Etikett>
        <Unterzeile x={210} y={490} farbe={F.linie}>
          sofort kommen, auch nachts
        </Unterzeile>
      </Folge>

      <Folge ab={3.2}>
        <g transform="translate(140 612)">
          <Haken r={34} />
        </g>
        <Etikett x={210} y={602}>
          Vorbeugen
        </Etikett>
        <Unterzeile x={210} y={640}>
          Vorhaut immer wieder nach vorn
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
