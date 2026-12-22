import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Virus } from './infekte-darm-keime-teile';

// Der Verlauf als Balken untereinander: Zeit bis zum Ausbruch, die kurze heftige Krankheit,
// die Zeit hoher Ansteckung (bis zwei Tage danach) und die lange Ausscheidung im Stuhl.

const X0 = 316; // Ansteckung
const X1 = 396; // Ausbruch
const X2 = 480; // Beschwerden vorbei
const X3 = 556; // zwei Tage danach
const X4 = 680; // Ende der Ausscheidung

function Balken({ y, von, bis, farbe, ab }: { y: number; von: number; bis: number; farbe: string; ab: number }) {
  return <Wachsen d={`M${von + 13} ${y} L${bis - 13} ${y}`} farbe={farbe} breite={26} dauer={1.1} ab={ab} />;
}

export default function Norovirus() {
  return (
    <Zeichnung titel="Verlauf einer Norovirus-Erkrankung: Von der Ansteckung bis zum Ausbruch vergehen sechs Stunden bis zwei Tage. Die Krankheit dauert ein bis zwei Tage. Sehr ansteckend ist man bis zwei Tage nach dem Ende der Beschwerden. Im Stuhl bleiben die Viren ein bis zwei Wochen.">
      <Virus x={76} y={72} r={20} />
      <Etikett x={124} y={66}>
        Kurz und heftig
      </Etikett>
      <Unterzeile x={124} y={96}>
        aber lange ansteckend
      </Unterzeile>

      {/* Hilfslinien: Ausbruch und Ende der Beschwerden */}
      <path d={`M${X1} 150 L${X1} 540 M${X2} 240 L${X2} 540`} stroke={F.leise} strokeWidth="2" strokeDasharray="5 8" opacity="0.7" />

      <Etikett x={40} y={196}>
        Bis zum Ausbruch
      </Etikett>
      <Balken y={188} von={X0} bis={X1} farbe={F.leise} ab={0.3} />
      <Unterzeile x={X1 + 14} y={196}>
        6 Stunden bis 2 Tage
      </Unterzeile>

      <Etikett x={40} y={306} farbe={F.kupferHell}>
        Krank
      </Etikett>
      <Balken y={298} von={X1} bis={X2} farbe={F.kupfer} ab={1.3} />
      <Unterzeile x={X2 + 14} y={306}>
        1 bis 2 Tage
      </Unterzeile>

      <Etikett x={40} y={416}>
        Sehr ansteckend
      </Etikett>
      <Balken y={408} von={X1} bis={X3} farbe={F.kupferHell} ab={2.3} />
      <Unterzeile x={X3 + 14} y={416}>
        + 2 Tage
      </Unterzeile>

      <Etikett x={40} y={526}>
        Viren im Stuhl
      </Etikett>
      <Balken y={518} von={X1} bis={X4} farbe={F.petrolHell} ab={3.3} />
      <Unterzeile x={X1 + 4} y={568}>
        1 bis 2 Wochen, auch länger
      </Unterzeile>

      <Etikett x={360} y={656} anker="middle" farbe={F.kupferHell}>
        Zu Hause bleiben bis 2 Tage danach
      </Etikett>
    </Zeichnung>
  );
}
