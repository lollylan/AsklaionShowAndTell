import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Schmerzverlauf über acht Wochen: Die Prellung (hell) ist meist nach drei bis fünf Wochen
// überstanden, der Bruch (Kupfer) nach sechs bis acht. Nach etwa zwei Wochen wird es spürbar
// besser. In Bewegung zeichnen sich die beiden Kurven nacheinander.

const X0 = 100;
const WOCHE = 68;
const Y0 = 470;
const x = (w: number) => X0 + w * WOCHE;

const PRELLUNG = `M${x(0)} 190 C${x(1)} 200 ${x(1.6)} 330 ${x(2.6)} 400 C${x(3.4)} 448 ${x(4)} 464 ${x(4.6)} ${Y0 - 4}`;
const BRUCH = `M${x(0)} 170 C${x(1.4)} 176 ${x(2)} 250 ${x(3)} 330 C${x(4.4)} 430 ${x(6)} 460 ${x(7.4)} ${Y0 - 4}`;

export default function RippenprellungVerlauf() {
  return (
    <Zeichnung titel="Schmerzverlauf über acht Wochen. Eine Rippenprellung ist oft nach drei bis fünf Wochen überstanden, ein Rippenbruch nach sechs bis acht Wochen. Nach etwa zwei Wochen wird es spürbar besser.">
      <Etikett x={60} y={70}>
        Es dauert, aber es heilt von selbst
      </Etikett>
      <Unterzeile x={60} y={102}>
        Schmerz im Lauf der Wochen
      </Unterzeile>

      <path d={`M${X0} 150 L${X0} ${Y0} L${x(8) + 20} ${Y0}`} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" markerEnd="url(#pfeilspitze)" />
      {[2, 4, 6, 8].map((w) => (
        <g key={w}>
          <path d={`M${x(w)} ${Y0} L${x(w)} ${Y0 + 10}`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
          <Unterzeile x={x(w)} y={Y0 + 38} anker="middle">
            {w}
          </Unterzeile>
        </g>
      ))}
      <Unterzeile x={x(4)} y={Y0 + 72} anker="middle">
        Wochen
      </Unterzeile>

      <path d={`M${x(2)} 160 L${x(2)} ${Y0}`} stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Wachsen d={PRELLUNG} farbe={F.leise} breite={7} dauer={2.6} ab={0.4} />
      <Wachsen d={BRUCH} farbe={F.kupfer} breite={8} dauer={3.4} ab={3} />

      <Folge ab={2.6} von={0}>
        <Unterzeile x={x(2) + 14} y={180}>
          nach 2 Wochen meist besser
        </Unterzeile>
      </Folge>

      <Unterzeile x={x(3.5)} y={330} farbe={F.kupferHell}>
        Bruch
      </Unterzeile>
      <Unterzeile x={x(0.25)} y={400}>
        Prellung
      </Unterzeile>

      <path d="M60 606 L110 606" stroke={F.leise} strokeWidth="7" strokeLinecap="round" />
      <Unterzeile x={124} y={614}>
        Prellung: oft 3 bis 5 Wochen
      </Unterzeile>
      <path d="M60 652 L110 652" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
      <Unterzeile x={124} y={660} farbe={F.kupferHell}>
        Bruch: meist 6 bis 8 Wochen
      </Unterzeile>
    </Zeichnung>
  );
}
