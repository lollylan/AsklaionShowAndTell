import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

const GRADE = [20, 30, 40, 50, 60, 70, 80, 90, 100];
const BODEN = 420;

/** Treppe der Grade 20 bis 100; ab 50 in Kupfer, darunter der Ausweis. */
export default function Schwerbehindertenausweis() {
  return (
    <Zeichnung titel="Treppe mit dem Grad der Behinderung von 20 bis 100 in Zehnerschritten. Ab 50 gilt man als schwerbehindert und bekommt den Ausweis, mit 30 oder 40 ist eine Gleichstellung möglich">
      <Etikett x={60} y={76}>
        Grad der Behinderung (GdB)
      </Etikett>
      <Unterzeile x={60} y={108}>
        in Zehnerschritten
      </Unterzeile>

      {GRADE.map((g, i) => {
        const x = 60 + i * 67;
        const h = 50 + i * 28;
        return (
          <g key={g}>
            <rect
              x={x}
              y={BODEN - h}
              width={57}
              height={h}
              rx="6"
              fill={g >= 50 ? F.kupfer : g >= 30 ? F.petrolHell : F.petrolDunkel}
              stroke={F.linie}
              strokeWidth="4"
            />
            <Unterzeile x={x + 28} y={BODEN + 34} anker="middle" farbe={F.linie}>
              {g}
            </Unterzeile>
          </g>
        );
      })}

      {/* Klammern unter den Zahlen */}
      <path d="M127 476 L127 488 L251 488 L251 476" fill="none" stroke={F.petrolHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Folge ab={1}>
        <path d="M261 476 L261 488 L653 488 L653 476" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={261} y={532} farbe={F.kupferHell}>
          Ab 50: schwerbehindert
        </Etikett>
      </Folge>
      <Unterzeile x={60} y={600}>
        30 und 40:
      </Unterzeile>
      <Unterzeile x={60} y={628}>
        Gleichstellung möglich
      </Unterzeile>

      {/* Ausweis */}
      <Folge ab={2}>
        <rect x={452} y={572} width={200} height={120} rx="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <rect x={452} y={572} width={200} height={26} rx="12" fill={F.kupfer} />
        <rect x={470} y={614} width={52} height={62} rx="6" fill={F.petrolHell} />
        <line x1={538} y1={624} x2={632} y2={624} stroke={F.petrolDunkel} strokeWidth="5" strokeLinecap="round" />
        <line x1={538} y1={646} x2={612} y2={646} stroke={F.petrolDunkel} strokeWidth="5" strokeLinecap="round" />
        <line x1={538} y1={668} x2={590} y2={668} stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
      </Folge>
    </Zeichnung>
  );
}
