import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const UHR: [number, number] = [540, 230];

/**
 * Links eine sitzende Person, Kopf nach vorn, die die Nasenflügel zusammendrückt, ein Kühlpack im
 * Nacken. Rechts die Uhr, die 10 bis 15 Minuten abläuft; unten rechts: nicht in den Nacken.
 */
export default function NasenblutenErsteHilfe() {
  const [ux, uy] = UHR;
  return (
    <Zeichnung titel="Links eine Person sitzt aufrecht auf einem Stuhl, beugt den Kopf nach vorn und drückt die Nasenflügel zusammen, im Nacken ein Kühlpack. Rechts eine Uhr: 10 bis 15 Minuten fest drücken, nicht loslassen. Unten rechts durchgestrichen: den Kopf nicht in den Nacken legen">
      {/* Stuhl */}
      <path d="M96 300 L96 490 L250 490 M110 490 L110 600 M240 490 L240 600" {...KONTUR} stroke={F.leise} />

      {/* Person */}
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Bein */}
        <path d="M150 470 L300 470 L300 600 L336 600" stroke={F.petrolHell} strokeWidth="34" />
        {/* Rumpf */}
        <path d="M150 468 L196 316" stroke={F.petrolHell} strokeWidth="44" />
        {/* Arm zur Nase */}
        <path d="M200 320 L240 410 L306 300" stroke={F.petrol} strokeWidth="24" />
      </g>
      {/* Kopf nach vorn gebeugt */}
      <circle cx="272" cy="262" r="44" {...KONTUR} fill={F.creme} />
      <path d="M312 268 L324 290 L306 294" {...KONTUR} strokeWidth="3" fill={F.creme} />
      <circle cx="310" cy="294" r="14" fill={F.creme} stroke={F.linie} strokeWidth="3" />

      {/* Kühlpack im Nacken */}
      <Folge ab={1.0}>
        <rect x="196" y="236" width="40" height="56" rx="10" transform="rotate(-24 216 264)" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d="M150 220 L200 252" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
        <Unterzeile x={130} y={206} anker="middle">
          kühl in den Nacken
        </Unterzeile>
      </Folge>

      <Pfeil d="M232 160 Q300 150 330 196" farbe={F.kupferHell} />
      <Etikett x={250} y={130} anker="middle">
        Kopf nach vorn
      </Etikett>
      <Etikett x={180} y={660} anker="middle">
        aufrecht sitzen
      </Etikett>

      {/* Uhr: 10 bis 15 Minuten */}
      <Folge ab={1.6}>
        <circle cx={ux} cy={uy} r="100" {...KONTUR} fill={F.petrolDunkel} />
        <Wachsen d={`M${ux} ${uy - 50} A50 50 0 0 1 ${ux + 50} ${uy}`} farbe={F.kupfer} breite={100} kappe="butt" ab={2} dauer={6} />
        {[0, 90, 180, 270].map((w) => (
          <line
            key={w}
            x1={ux + 84 * Math.sin((w * Math.PI) / 180)}
            y1={uy - 84 * Math.cos((w * Math.PI) / 180)}
            x2={ux + 96 * Math.sin((w * Math.PI) / 180)}
            y2={uy - 96 * Math.cos((w * Math.PI) / 180)}
            stroke={F.linie}
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}
        <circle cx={ux} cy={uy} r="100" {...KONTUR} />
        <circle cx={ux} cy={uy} r="7" fill={F.linie} />
        <Etikett x={ux} y={376} anker="middle" farbe={F.kupferHell}>
          10 bis 15 Minuten
        </Etikett>
        <Unterzeile x={ux} y={410} anker="middle">
          fest drücken, nicht loslassen
        </Unterzeile>
      </Folge>

      {/* falsch: Kopf in den Nacken */}
      <Folge ab={2.6}>
        <path d="M540 620 L532 566" stroke={F.leise} strokeWidth="20" strokeLinecap="round" />
        <circle cx="514" cy="534" r="34" {...KONTUR} fill={F.creme} />
        <path d="M528 504 L546 482 L544 510" {...KONTUR} strokeWidth="3" fill={F.creme} />
        <path d="M500 484 L604 612 M604 484 L500 612" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
        <Etikett x={552} y={664} anker="middle" farbe={F.kupferHell}>
          nicht in den Nacken
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
