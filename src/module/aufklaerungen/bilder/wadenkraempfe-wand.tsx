import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

const UHR: [number, number] = [140, 200];

/**
 * Wadendehnung an der Wand: Hände an der Wand, vorderes Bein gebeugt, hinteres Bein gestreckt
 * mit der Ferse am Boden. Die Uhr zeigt eine halbe Minute je Bein (läuft in Echtzeit ab).
 */
export default function WadenkraempfeWand() {
  const [ux, uy] = UHR;
  return (
    <Zeichnung titel="Eine Person dehnt jeden Abend die Wade an der Wand: Hände an der Wand, vorderes Bein gebeugt, hinteres Bein gestreckt, die Ferse bleibt am Boden. Eine Uhr zeigt eine halbe Minute je Bein">
      <Etikett x={360} y={72} anker="middle">
        Jeden Abend dehnen
      </Etikett>

      {/* Wand und Boden */}
      <rect x="610" y="120" width="40" height="520" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <path d="M60 640 L650 640" {...KONTUR} stroke={F.leise} />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* hinteres Bein gestreckt */}
        <path d="M380 420 L236 622 L280 624" stroke={F.petrolHell} strokeWidth="30" />
        {/* vorderes Bein gebeugt */}
        <path d="M380 420 L476 516 L456 622 L500 624" stroke={F.petrol} strokeWidth="30" />
        {/* Rumpf */}
        <path d="M380 420 L478 304" stroke={F.petrolHell} strokeWidth="44" />
        {/* Arme zur Wand */}
        <path d="M478 308 L600 300" stroke={F.petrol} strokeWidth="22" />
      </g>
      <circle cx="604" cy="300" r="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <circle cx="514" cy="254" r="38" {...KONTUR} fill={F.creme} />

      {/* gedehnte Wade */}
      <Folge ab={0.8}>
        <path d="M262 586 L302 530" stroke={F.kupfer} strokeWidth="12" strokeLinecap="round" />
        <Zeiger von={[200, 486]} nach={[282, 556]} />
        <Unterzeile x={160} y={470} anker="middle" farbe={F.kupferHell}>
          Wade dehnt sich
        </Unterzeile>
        <Zeiger von={[150, 670]} nach={[232, 630]} />
        <Unterzeile x={130} y={696} anker="middle">
          Ferse am Boden
        </Unterzeile>
      </Folge>

      {/* Uhr: eine halbe Minute */}
      <circle cx={ux} cy={uy} r="70" {...KONTUR} fill={F.petrolDunkel} />
      <Wachsen d={`M${ux} ${uy - 35} A35 35 0 0 1 ${ux} ${uy + 35}`} farbe={F.kupfer} breite={70} kappe="butt" ab={1.2} dauer={30} />
      <circle cx={ux} cy={uy} r="70" {...KONTUR} />
      <circle cx={ux} cy={uy} r="6" fill={F.linie} />
      <Unterzeile x={ux} y={310} anker="middle">
        halbe Minute je Bein
      </Unterzeile>
    </Zeichnung>
  );
}
