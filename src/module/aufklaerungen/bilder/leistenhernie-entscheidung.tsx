import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Zwei Wege nebeneinander: abwarten und beobachten oder operieren. Der Pfeil dazwischen zeigt,
// dass aus dem Abwarten später oft doch eine Operation wird. Unten der Notfall Einklemmung.

function Feld({ x, farbe }: { x: number; farbe: string }) {
  return <rect x={x} y="70" width="300" height="400" rx="22" fill={F.petrolDunkel} stroke={farbe} strokeWidth="4" />;
}

export default function LeistenhernieEntscheidung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Zwei Wege beim Leistenbruch: Männer mit kaum Beschwerden können abwarten und beobachten. Bei Beschwerden, wachsendem Bruch und bei Frauen wird operiert. Viele, die abwarten, lassen später doch operieren. Ein eingeklemmter Bruch ist ein Notfall."
    >
      {/* Abwarten */}
      <Feld x={30} farbe={F.leise} />
      {/* Auge: beobachten */}
      <path d="M110 170 Q180 110 250 170 Q180 230 110 170 Z" {...KONTUR} fill={F.petrol} />
      <circle cx="180" cy="170" r="22" fill={F.linie} />
      <circle cx="180" cy="170" r="10" fill={F.tief} />
      <Etikett x={180} y={290} anker="middle">
        Abwarten
      </Etikett>
      <Unterzeile x={180} y={340} anker="middle">
        Mann
      </Unterzeile>
      <Unterzeile x={180} y={374} anker="middle">
        kaum Beschwerden
      </Unterzeile>
      <Unterzeile x={180} y={408} anker="middle">
        Bruch wächst nicht
      </Unterzeile>

      {/* Operieren */}
      <Folge ab={1.2}>
        <Feld x={390} farbe={F.kupfer} />
        {/* Netz über der Lücke */}
        <rect x="480" y="120" width="120" height="100" rx="14" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <g stroke={F.creme} strokeWidth="2">
          {[500, 520, 540, 560, 580].map((x) => (
            <line key={x} x1={x} y1="124" x2={x} y2="216" />
          ))}
          {[140, 160, 180, 200].map((y) => (
            <line key={y} x1="484" y1={y} x2="596" y2={y} />
          ))}
        </g>
        <Etikett x={540} y={290} anker="middle" farbe={F.kupferHell}>
          Operieren
        </Etikett>
        <Unterzeile x={540} y={340} anker="middle">
          Beschwerden
        </Unterzeile>
        <Unterzeile x={540} y={374} anker="middle">
          Bruch wird größer
        </Unterzeile>
        <Unterzeile x={540} y={408} anker="middle">
          bei Frauen
        </Unterzeile>
      </Folge>

      {/* aus Abwarten wird oft später eine Operation */}
      <Folge ab={2.4}>
        <Pfeil d="M180 480 C180 560 540 560 540 484" farbe={F.leise} />
        <Unterzeile x={360} y={580} anker="middle">
          meist später doch
        </Unterzeile>
      </Folge>

      <Folge ab={3.4}>
        <Etikett x={360} y={650} anker="middle" farbe={F.kupferHell}>
          Eingeklemmt: Notfall
        </Etikett>
        <Unterzeile x={360} y={684} anker="middle">
          sofort ins Krankenhaus
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
