import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Drei Wege der Operation, jeweils von oben auf die Gesäßfalte gesehen (gestrichelte Mittellinie):
// kleiner Eingriff an den Öffnungen, Ausschneiden mit offener Wundheilung, Verschluss mit
// verschobener Haut seitlich der Mitte. In Bewegung erscheinen die drei nacheinander.

const SPALTEN = [130, 360, 590];
const OBEN = 170;
const HOEHE = 250;

function Feld({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 90} y={OBEN} width="180" height={HOEHE} rx="20" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d={`M${x} ${OBEN + 14} L${x} ${OBEN + HOEHE - 14}`} stroke={F.leise} strokeWidth="3" strokeDasharray="6 10" strokeLinecap="round" />
    </g>
  );
}

export default function SteissbeinfistelBehandlung() {
  const [a, b, c] = SPALTEN;
  const my = OBEN + HOEHE / 2;
  return (
    <Zeichnung titel="Drei Wege, eine Steißbeinfistel zu operieren, von oben auf die Gesäßfalte gesehen. Links ein kleiner Eingriff, bei dem nur die Öffnungen und der Gang ausgeschnitten werden. In der Mitte das Ausschneiden mit offener Wundheilung, das etwa ein bis drei Monate dauert. Rechts der Verschluss mit verschobener Haut, die Naht liegt neben der Mitte.">
      <Etikett x={360} y={76} anker="middle">
        Geplante Operation
      </Etikett>
      <Unterzeile x={360} y={108} anker="middle">
        welcher Weg passt, hängt von der Größe ab
      </Unterzeile>

      {/* 1: kleiner Eingriff */}
      <Folge ab={0.4}>
        <Feld x={a} />
        {[my - 50, my, my + 50].map((y) => (
          <circle key={y} cx={a} cy={y} r="13" fill={F.tief} stroke={F.kupferHell} strokeWidth="5" />
        ))}
        <Etikett x={a} y={470} anker="middle">
          Kleiner Eingriff
        </Etikett>
        <Unterzeile x={a} y={500} anker="middle">
          nur Öffnungen
        </Unterzeile>
        <Unterzeile x={a} y={526} anker="middle">
          und Gang
        </Unterzeile>
        <Unterzeile x={a} y={562} anker="middle" farbe={F.kupferHell}>
          heilt schnell
        </Unterzeile>
      </Folge>

      {/* 2: offene Wundheilung */}
      <Folge ab={1.4}>
        <Feld x={b} />
        <path d={`M${b} ${my - 92} C${b + 46} ${my - 40} ${b + 46} ${my + 40} ${b} ${my + 92} C${b - 46} ${my + 40} ${b - 46} ${my - 40} ${b} ${my - 92} Z`} fill={F.tief} stroke={F.kupfer} strokeWidth="7" strokeLinejoin="round" />
        <Etikett x={b} y={470} anker="middle">
          Offen heilen
        </Etikett>
        <Unterzeile x={b} y={500} anker="middle">
          Wunde bleibt offen,
        </Unterzeile>
        <Unterzeile x={b} y={526} anker="middle">
          heilt von unten
        </Unterzeile>
        <Unterzeile x={b} y={562} anker="middle" farbe={F.kupferHell}>
          1 bis 3 Monate
        </Unterzeile>
      </Folge>

      {/* 3: Verschluss seitlich der Mitte */}
      <Folge ab={2.4}>
        <Feld x={c} />
        <path d={`M${c + 30} ${my - 92} C${c + 52} ${my - 40} ${c + 52} ${my + 40} ${c + 30} ${my + 92}`} {...KONTUR} stroke={F.kupferHell} strokeWidth="5" />
        {[-70, -42, -14, 14, 42, 70].map((dy) => {
          const x = c + 46 - (Math.abs(dy) / 70) * 12;
          return <path key={dy} d={`M${x - 12} ${my + dy} L${x + 12} ${my + dy}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />;
        })}
        <Etikett x={c} y={470} anker="middle">
          Verschließen
        </Etikett>
        <Unterzeile x={c} y={500} anker="middle">
          mit verschobener Haut,
        </Unterzeile>
        <Unterzeile x={c} y={526} anker="middle">
          Naht neben der Mitte
        </Unterzeile>
      </Folge>

      <path d="M50 600 L670 600" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={648} anker="middle" farbe={F.kupferHell}>
        Abszess: zuerst rasch öffnen
      </Etikett>
      <Unterzeile x={360} y={680} anker="middle">
        der Eiter fließt ab, der Schmerz lässt sofort nach
      </Unterzeile>
    </Zeichnung>
  );
}
