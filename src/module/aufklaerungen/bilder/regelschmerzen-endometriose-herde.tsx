import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Gebaermutter } from './kinder-mann-frau-teile';

/** Ein Endometrioseherd: kleiner Kupferfleck mit hellem Rand. */
function Herd({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />;
}

/** Endometriose: Herde außerhalb der Gebärmutter am Bauchfell, am Eierstock, an Darm und Blase. */
export default function RegelschmerzenEndometrioseHerde() {
  return (
    <Zeichnung titel="Gebärmutter von vorn mit Eileitern und Eierstöcken, darunter die Blase, rechts unten der Darm. Kleine Herde aus Gewebe ähnlich der Gebärmutterschleimhaut sitzen außen am Bauchfell, an Darm und Blase. Am linken Eierstock hat sich eine Schokoladenzyste gebildet">
      {/* Darm und Blase */}
      <path d="M680 330 C640 430 560 470 540 560 C530 610 540 650 560 690" fill="none" stroke={F.linie} strokeWidth="54" strokeLinecap="round" />
      <path d="M680 330 C640 430 560 470 540 560 C530 610 540 650 560 690" fill="none" stroke={F.petrolDunkel} strokeWidth="44" strokeLinecap="round" />
      <ellipse cx="300" cy="560" rx="110" ry="62" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />

      <Gebaermutter />
      <g className="regelschmerzen-endometriose-herde-zyste-form">
        <circle cx="150" cy="276" r="22" fill={F.kupfer} stroke={F.tief} strokeWidth="4" />
      </g>

      <Folge ab={0.6}>
        <Herd x={318} y={176} />
        <Herd x={410} y={174} r={9} />
        <Herd x={252} y={300} r={9} />
        <Herd x={470} y={286} />
      </Folge>
      <Folge ab={1.4}>
        <Herd x={560} y={540} />
        <Herd x={548} y={600} r={9} />
      </Folge>
      <Folge ab={2.1}>
        <Herd x={262} y={526} r={9} />
        <Herd x={330} y={512} />
      </Folge>

      <Etikett x={360} y={90} anker="middle" farbe={F.kupferHell}>
        Herde am Bauchfell
      </Etikett>
      <Zeiger von={[360, 104]} nach={[400, 168]} />
      <Unterzeile x={60} y={370}>
        Schokoladenzyste
      </Unterzeile>
      <Zeiger von={[120, 350]} nach={[146, 298]} />
      <Unterzeile x={130} y={500}>
        Blase
      </Unterzeile>
      <Zeiger von={[160, 508]} nach={[200, 540]} />
      <Unterzeile x={430} y={540}>
        Darm
      </Unterzeile>
      <Zeiger von={[486, 534]} nach={[548, 524]} />
      <Etikett x={600} y={150} anker="middle">
        Gebärmutter
      </Etikett>
      <Zeiger von={[560, 160]} nach={[454, 214]} />
    </Zeichnung>
  );
}
