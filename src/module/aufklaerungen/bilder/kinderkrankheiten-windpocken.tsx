import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Hautschnitt } from './haut-infekte-teile';

const OBEN = 170;

/** Windpocken: Fleck, Bläschen, Kruste nacheinander; darunter, wie lange man ansteckt. */
export default function KinderkrankheitenWindpocken() {
  return (
    <Zeichnung titel="Windpocken im Hautschnitt: aus einem roten Fleck wird ein Bläschen, daraus eine Kruste. Darunter eine Zeitleiste: Ansteckend ist man schon kurz vor dem Ausschlag und so lange, bis alle Bläschen verkrustet sind">
      {/* Fleck */}
      <Hautschnitt x={30} y={OBEN} b={200} h={100} />
      <ellipse cx="130" cy={OBEN} rx="46" ry="12" fill={F.kupfer} />
      <Etikett x={130} y={330} anker="middle">
        roter Fleck
      </Etikett>

      {/* Bläschen */}
      <Folge ab={1.2}>
        <Pfeil d={`M232 ${OBEN - 30} L270 ${OBEN - 30}`} farbe={F.leise} />
        <Hautschnitt x={260} y={OBEN} b={200} h={100} />
        <path d={`M310 ${OBEN} Q360 ${OBEN - 90} 410 ${OBEN} Z`} fill={F.creme} stroke={F.kupfer} strokeWidth="5" strokeLinejoin="round" />
        <Etikett x={360} y={330} anker="middle">
          Bläschen
        </Etikett>
      </Folge>

      {/* Kruste */}
      <Folge ab={2.2}>
        <Pfeil d={`M462 ${OBEN - 30} L500 ${OBEN - 30}`} farbe={F.leise} />
        <Hautschnitt x={490} y={OBEN} b={200} h={100} />
        <path
          d={`M542 ${OBEN + 2} Q548 ${OBEN - 26} 570 ${OBEN - 22} Q590 ${OBEN - 38} 612 ${OBEN - 22} Q634 ${OBEN - 26} 638 ${OBEN + 2} Z`}
          fill={F.kupferHell}
          stroke={F.kupfer}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Etikett x={590} y={330} anker="middle">
          Kruste
        </Etikett>
      </Folge>

      {/* Zeitleiste */}
      <Etikett x={80} y={460} farbe={F.kupferHell}>
        ansteckend
      </Etikett>
      <Wachsen d="M100 500 L620 500" farbe={F.kupfer} breite={36} dauer={2.4} ab={3} />
      <path d="M80 548 L650 548" {...KONTUR} stroke={F.leise} strokeWidth={3} />
      <path d="M200 534 L200 562 M620 534 L620 562" {...KONTUR} />
      <Unterzeile x={200} y={596} anker="middle" farbe={F.linie}>
        Ausschlag beginnt
      </Unterzeile>
      <Unterzeile x={640} y={596} anker="end" farbe={F.linie}>
        alle Bläschen verkrustet
      </Unterzeile>
    </Zeichnung>
  );
}
