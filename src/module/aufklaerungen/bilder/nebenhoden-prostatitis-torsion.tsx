import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Uhr } from './kinder-mann-frau-teile';

const STRANG_A = 'M520 90 C498 110 542 130 520 150 C498 170 542 190 520 210 C506 224 526 236 520 250';
const STRANG_B = 'M520 90 C542 110 498 130 520 150 C542 170 498 190 520 210 C534 224 514 236 520 250';

/** Links ein Hoden am geraden Samenstrang, rechts ist der Strang verdreht, der Hoden steht hoch und quer. */
export default function NebenhodenProstatitisTorsion() {
  return (
    <Zeichnung titel="Hodenverdrehung: Links hängt der Hoden normal am geraden Samenstrang. Rechts hat sich der Samenstrang verdreht, der Hoden steht höher und quer und bekommt kein Blut mehr, es schmerzt stark. Darunter: Es zählen Stunden, sofort in die Klinik oder 112">
      {/* normal */}
      <path d="M200 90 L200 300" stroke={F.linie} strokeWidth="14" strokeLinecap="round" />
      <path d="M200 90 L200 300" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="200" cy="380" rx="62" ry="80" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <Unterzeile x={40} y={200}>
        Samenstrang
      </Unterzeile>
      <Zeiger von={[110, 214]} nach={[192, 250]} />
      <Etikett x={200} y={512} anker="middle">
        normal
      </Etikett>

      {/* verdreht */}
      <path d={STRANG_A} fill="none" stroke={F.linie} strokeWidth="12" strokeLinecap="round" />
      <path d={STRANG_B} fill="none" stroke={F.linie} strokeWidth="12" strokeLinecap="round" />
      <path d={STRANG_A} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      <path d={STRANG_B} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      <g className="nebenhoden-prostatitis-torsion-dreh">
        <ellipse cx="520" cy="318" rx="80" ry="62" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </g>
      <g className="nebenhoden-prostatitis-torsion-schmerz" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round">
        <path d="M418 268 L392 252" />
        <path d="M412 330 L382 334" />
        <path d="M622 268 L648 252" />
        <path d="M628 330 L658 334" />
        <path d="M520 400 L520 428" />
      </g>
      <Etikett x={520} y={474} anker="middle" farbe={F.kupferHell}>
        verdreht
      </Etikett>
      <Unterzeile x={520} y={508} anker="middle">
        kein Blut mehr
      </Unterzeile>

      {/* Zeit */}
      <Folge ab={2.4}>
        <rect x="60" y="566" width="600" height="124" rx="26" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="4" />
        <g transform="translate(140 628)">
          <Uhr r={40} />
        </g>
        <Etikett x={210} y={618} farbe={F.kupferHell}>
          Es zählen Stunden
        </Etikett>
        <Unterzeile x={210} y={656} farbe={F.linie}>
          sofort in die Klinik oder 112
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
