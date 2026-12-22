import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { HodenNormal } from './mann-teile';

const STRANG_A = 'M520 70 C498 90 542 110 520 130 C498 150 542 170 520 190 C506 204 526 216 520 230';
const STRANG_B = 'M520 70 C542 90 498 110 520 130 C542 150 498 170 520 190 C534 204 514 216 520 230';

/** Links fließt Blut durch den geraden Samenstrang, rechts ist er verdreht und abgeklemmt; unten die Operation. */
export default function HodenschmerzTorsion() {
  return (
    <Zeichnung titel="Links ein normaler Hoden: Durch den geraden Samenstrang fließt Blut. Rechts die Hodenverdrehung: Der Samenstrang ist verdreht und abgeklemmt, der Hoden steht höher und quer und bekommt kein Blut. Darunter die Operation: zurückdrehen und festnähen, auch auf der anderen Seite">
      <g transform="translate(200 70)">
        <HodenNormal />
      </g>
      <Fluss d="M200 80 L200 280" farbe={F.creme} breite={6} dauer={1.6} />
      <Unterzeile x={40} y={170}>
        Samenstrang
      </Unterzeile>
      <Zeiger von={[110, 184]} nach={[192, 220]} />
      <Etikett x={200} y={482} anker="middle">
        normal
      </Etikett>
      <Unterzeile x={200} y={516} anker="middle">
        Blut fließt
      </Unterzeile>

      <path d={STRANG_A} fill="none" stroke={F.linie} strokeWidth="12" strokeLinecap="round" />
      <path d={STRANG_B} fill="none" stroke={F.linie} strokeWidth="12" strokeLinecap="round" />
      <path d={STRANG_A} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      <path d={STRANG_B} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      <g className="hodenschmerz-torsion-dreh">
        <ellipse cx="520" cy="298" rx="80" ry="62" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </g>
      <g className="hodenschmerz-torsion-schmerz" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round">
        <path d="M418 248 L392 232" />
        <path d="M412 310 L382 314" />
        <path d="M622 248 L648 232" />
        <path d="M628 310 L658 314" />
        <path d="M520 380 L520 408" />
      </g>
      <Etikett x={520} y={482} anker="middle" farbe={F.kupferHell}>
        verdreht
      </Etikett>
      <Unterzeile x={520} y={516} anker="middle">
        kein Blut mehr
      </Unterzeile>

      <Folge ab={2.6}>
        <rect x="60" y="566" width="600" height="116" rx="26" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={360} y={616} anker="middle" farbe={F.kupferHell}>
          Operation sofort
        </Etikett>
        <Unterzeile x={360} y={652} anker="middle" farbe={F.linie}>
          zurückdrehen und festnähen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
