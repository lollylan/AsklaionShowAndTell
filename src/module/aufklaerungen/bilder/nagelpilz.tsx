import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Zehenspitze von der Seite, Spitze nach rechts, Mitte bei (0, 0). Links geht sie in den Fuß über. */
const ZEH = 'M-140 -30 L50 -30 C115 -30 140 20 128 60 C116 96 70 104 20 104 L-140 104';
/** Hautfalte über der Nagelwurzel. */
const FALTE = 'M-118 -30 Q-100 -48 -80 -42';

/** Längsschnitt durch zwei Zehenspitzen: links gesunder Nagel, rechts verdickter Pilznagel. */
export default function Nagelpilz() {
  return (
    <Zeichnung titel="Zwei Zehenspitzen im Schnitt von der Seite: links liegt ein dünner, gesunder Nagel flach auf, rechts ist der Nagel durch Pilz verdickt und gelblich, er hebt sich ab und darunter sammeln sich krümelige Reste">
      {/* Gesunder Zeh */}
      <g transform="translate(190 340) scale(1.15)">
        <path d={ZEH} {...KONTUR} fill={F.petrol} />
        <path d="M-90 -36 L58 -38 Q100 -38 114 -22" fill="none" stroke={F.petrolHell} strokeWidth="11" strokeLinecap="round" />
        <path d="M-90 -36 L58 -38 Q100 -38 114 -22" fill="none" stroke={F.linie} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <path d={FALTE} {...KONTUR} fill={F.petrol} />
      </g>

      {/* Zeh mit Nagelpilz */}
      <g transform="translate(530 340) scale(1.15)">
        <path d={ZEH} {...KONTUR} fill={F.petrol} />
        {/* Krümel zwischen Nagel und Nagelbett */}
        <g className="nagelpilz-kruemel-form">
          <path d="M-24 -31 L60 -50 L110 -48 Q118 -36 110 -24 L40 -29 Z" fill={F.kupfer} />
          <g fill={F.kupferHell}>
            <circle cx="20" cy="-36" r="4" />
            <circle cx="52" cy="-40" r="5" />
            <circle cx="84" cy="-40" r="4" />
            <circle cx="100" cy="-32" r="4" />
          </g>
        </g>
        {/* verdickte, gelbliche Nagelplatte mit bröckeligem Vorderrand */}
        <g className="nagelpilz-nagel-form">
          <path
            d="M-90 -38 L-20 -44 L46 -74 L80 -72 L88 -78 L100 -70 L108 -74 L116 -58 L110 -52 L116 -46 L60 -52 L-20 -34 L-90 -32 Z"
            fill={F.kupferHell}
            stroke={F.linie}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M-10 -42 L50 -66 M10 -40 L70 -58" stroke={F.kupfer} strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d={FALTE} {...KONTUR} fill={F.petrol} />
      </g>

      <Etikett x={190} y={110} anker="middle">
        Gesunder Nagel
      </Etikett>
      <Unterzeile x={190} y={142} anker="middle">
        dünn, liegt flach auf
      </Unterzeile>
      <Etikett x={530} y={110} anker="middle" farbe={F.kupferHell}>
        Nagelpilz
      </Etikett>
      <Unterzeile x={530} y={142} anker="middle">
        gelblich, dick, bröckelig
      </Unterzeile>

      <Folge ab={2.4}>
        <Zeiger von={[480, 560]} nach={[592, 300]} />
        <Etikett x={360} y={600} anker="middle">
          Krümel unter dem Nagel
        </Etikett>
        <Unterzeile x={360} y={632} anker="middle">
          der Nagel hebt sich ab
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
