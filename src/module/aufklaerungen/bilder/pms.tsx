import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Der Zyklus als Zeitleiste: Regel, Eisprung, danach wachsen die Beschwerden bis zur nächsten
// Regel und hören mit ihr auf.

const X0 = 60;
const TAG = 600 / 33;
const x = (tag: number) => X0 + (tag - 1) * TAG;
const Y = 330;

export default function Pms() {
  return (
    <Zeichnung titel="Zeitleiste eines Zyklus: Am Anfang die Regel, in der Mitte der Eisprung. Danach nehmen die Beschwerden bis zur nächsten Regel zu und hören mit ihr wieder auf. Darunter: körperliche Beschwerden wie Brustspannen, Blähbauch und Kopfweh, seelische wie Gereiztheit, Traurigkeit und Müdigkeit">
      {/* Beschwerden: ansteigender Keil nach dem Eisprung */}
      <Folge ab={1.6} dauer={1.4}>
        <path d={`M${x(17)} ${Y} L${x(29)} ${Y - 130} L${x(29)} ${Y} Z`} fill={F.kupferHell} opacity="0.9" />
        <Etikett x={x(28)} y={150} anker="end" farbe={F.kupferHell}>
          Beschwerden
        </Etikett>
        <Unterzeile x={x(28)} y={182} anker="end">
          nehmen zu
        </Unterzeile>
      </Folge>

      {/* Achse mit den beiden Blutungen */}
      <Wachsen d={`M${X0} ${Y} L${X0 + 600} ${Y}`} farbe={F.linie} breite={4} dauer={1.6} />
      <rect x={x(1)} y={Y - 14} width={x(6) - x(1)} height="28" rx="8" fill={F.kupfer} />
      <rect x={x(29)} y={Y - 14} width={x(34) - x(29)} height="28" rx="8" fill={F.kupfer} />
      <Unterzeile x={x(1)} y={Y + 50}>
        Regel
      </Unterzeile>
      <Unterzeile x={x(34)} y={Y + 50} anker="end">
        Regel
      </Unterzeile>

      {/* Eisprung */}
      <Folge ab={0.9}>
        <circle cx={x(14)} cy={Y} r="15" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <Zeiger von={[x(14), 238]} nach={[x(14), Y - 26]} />
        <Etikett x={x(14)} y={226} anker="middle">
          Eisprung
        </Etikett>
      </Folge>
      <Unterzeile x={x(10)} y={Y + 50} anker="middle">
        gute Tage
      </Unterzeile>

      <path d="M60 440 L660 440" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Folge ab={2.6}>
        <Etikett x={60} y={510}>
          Körper
        </Etikett>
        <Unterzeile x={60} y={544}>
          Brustspannen, Blähbauch, Kopfweh
        </Unterzeile>
      </Folge>
      <Folge ab={3.2}>
        <Etikett x={60} y={620}>
          Seele
        </Etikett>
        <Unterzeile x={60} y={654}>
          gereizt, traurig, müde
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
