import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { AugeVorn, Tropfflasche, Tropfen } from './augen-teile';

// Links Tränenersatz ins Auge; rechts das Oberlid von vorn mit den Lidranddrüsen:
// erst Wärme, dann sanft zum Lidrand hin massieren, und das Fett tritt aus.

const DRUESEN = [440, 480, 520, 560, 600, 640];
const LIDRAND = 420;

/** Trockenes Auge: Tränenersatz und Lidrandpflege mit Wärme und Massage. */
export default function TrockenesAugeLidrand() {
  return (
    <Zeichnung titel="Links tropft Tränenersatz aus einer Flasche ins Auge; rechts das Oberlid mit den Lidranddrüsen: eine warme Kompresse liegt darauf, dann wird zum Lidrand hin massiert und das Fett tritt an den Drüsenöffnungen aus">
      {/* Tränenersatz */}
      <g transform="translate(180 290)">
        <Tropfflasche />
      </g>
      <Tropfen x={180} y={336} h={28} />
      <g transform="translate(180 430) scale(0.9)">
        <AugeVorn id="trockenes-auge-lidrand-auge" />
      </g>
      <Etikett x={180} y={570} anker="middle">
        Tränenersatz
      </Etikett>
      <Unterzeile x={180} y={602} anker="middle">
        ohne Konservierungsstoffe
      </Unterzeile>

      {/* Lidrandpflege */}
      <Etikett x={545} y={110} anker="middle">
        Lidrandpflege
      </Etikett>
      <Folge ab={0.4}>
        <rect x="410" y="150" width="270" height="56" rx="16" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <g fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
          {[470, 545, 620].map((x) => (
            <path key={x} d={`M${x} 196 q-8 -10 0 -20 q8 -10 0 -20`} />
          ))}
        </g>
      </Folge>
      <path d={`M410 236 L680 236 L680 ${LIDRAND} Q545 ${LIDRAND + 18} 410 ${LIDRAND} Z`} fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <g stroke={F.petrolHell} strokeWidth="14" strokeLinecap="round">
        {DRUESEN.map((x) => (
          <path key={x} d={`M${x} 262 L${x} ${LIDRAND - 8}`} />
        ))}
      </g>
      <g stroke={F.linie} strokeWidth="3.5" strokeLinecap="round">
        {[425, 460, 500, 540, 580, 620, 662].map((x) => (
          <path key={x} d={`M${x} ${LIDRAND + 10} q4 22 12 34`} fill="none" />
        ))}
      </g>
      <Folge ab={2.4} von={0}>
        <g fill={F.kupferHell} stroke={F.linie} strokeWidth="2">
          {DRUESEN.map((x) => (
            <circle key={x} cx={x} cy={LIDRAND + 6} r="7" />
          ))}
        </g>
      </Folge>
      <Folge ab={1.4} von={0}>
        <Pfeil d={`M390 270 L390 ${LIDRAND - 10}`} farbe={F.linie} breite={5} />
      </Folge>
      <Unterzeile x={545} y={510} anker="middle">
        erst Wärme, dann sanft
      </Unterzeile>
      <Unterzeile x={545} y={542} anker="middle">
        zum Lidrand massieren
      </Unterzeile>
    </Zeichnung>
  );
}
