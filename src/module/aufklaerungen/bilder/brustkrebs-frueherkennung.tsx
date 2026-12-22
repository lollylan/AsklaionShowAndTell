import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Früherkennung auf der Altersleiste: Abtasten ab 30 jedes Jahr, Mammographie von 50 bis 75
// alle zwei Jahre; 45 bis 49 kommt hinzu (Beschluss 2026, Start voraussichtlich 2027).

const x = (alter: number) => 60 + (alter - 30) * 12;

export default function BrustkrebsFrueherkennung() {
  return (
    <Zeichnung titel="Altersleiste zur Früherkennung: ab 30 einmal im Jahr Abtasten in der Frauenarztpraxis; von 50 bis 75 alle zwei Jahre Mammographie; für 45 bis 49 Jahre ist die Mammographie neu beschlossen und startet voraussichtlich 2027">
      <Etikett x={60} y={90}>
        Abtasten
      </Etikett>
      <Unterzeile x={60} y={122}>
        ab 30, einmal im Jahr
      </Unterzeile>
      <Wachsen d={`M${x(30) + 12} 160 L${x(80) - 12} 160`} farbe={F.petrolHell} breite={24} ab={0.4} dauer={1.4} />

      <Etikett x={60} y={270}>
        Mammographie
      </Etikett>
      <Unterzeile x={60} y={302}>
        50 bis 75, alle 2 Jahre
      </Unterzeile>
      <Wachsen d={`M${x(50) + 12} 340 L${x(75) - 12} 340`} farbe={F.leise} breite={24} ab={1.6} dauer={1.2} />

      <Folge ab={2.9}>
        <path d={`M${x(45) + 4} 340 L${x(50) - 16} 340`} stroke={F.kupfer} strokeWidth="24" strokeLinecap="butt" />
        <Etikett x={60} y={430} farbe={F.kupferHell}>
          Neu: 45 bis 49
        </Etikett>
        <Unterzeile x={60} y={462}>
          Start voraussichtlich 2027
        </Unterzeile>
        <path d={`M${x(47)} 356 L${x(47)} 402`} stroke={F.kupferHell} strokeWidth="2" strokeLinecap="round" />
      </Folge>

      {/* Altersachse */}
      <path d={`M${x(30)} 580 L${x(80)} 580`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {[30, 45, 50, 75].map((a) => (
        <g key={a}>
          <path d={`M${x(a)} 566 L${x(a)} 594`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
          <Unterzeile x={x(a)} y={630} anker="middle">
            {a}
          </Unterzeile>
        </g>
      ))}
      <Unterzeile x={680} y={672} anker="end">
        Alter in Jahren
      </Unterzeile>
    </Zeichnung>
  );
}
