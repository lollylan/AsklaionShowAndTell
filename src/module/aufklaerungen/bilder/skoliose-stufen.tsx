import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Behandlung im Wachstum nach dem Krümmungswinkel (Cobb-Winkel): eine Skala mit drei Bereichen –
// beobachten, Korsett, Operation. Darüber je eine kleine Wirbelsäule mit zunehmender Krümmung.
// In Bewegung erscheinen die Bereiche nacheinander.

const Y = 420;
const BEREICHE = [
  { x: 50, b: 190, farbe: F.petrolHell, titel: 'Beobachten', unter: ['10 bis 20 Grad', 'Kontrolle alle', '4 bis 6 Monate'], bogen: 10 },
  { x: 250, b: 240, farbe: F.petrol, titel: 'Korsett', unter: ['ab 20 bis 25 Grad,', 'bis zum Ende', 'des Wachstums'], bogen: 26 },
  { x: 500, b: 170, farbe: F.kupfer, titel: 'Operation', unter: ['ab etwa', '40 bis 50 Grad'], bogen: 48 },
];

function Saeulchen({ x, bogen }: { x: number; bogen: number }) {
  const d = `M${x} 150 Q${x + bogen * 1.6} 235 ${x} 320`;
  return (
    <g>
      <path d={d} fill="none" stroke={F.linie} strokeWidth="26" strokeLinecap="round" />
      <path d={d} fill="none" stroke={F.tief} strokeWidth="18" strokeLinecap="round" strokeDasharray="14 6" />
    </g>
  );
}

export default function SkolioseStufen() {
  return (
    <Zeichnung spiegelbar titel="Behandlung der Skoliose im Wachstum nach dem Krümmungswinkel: leichte Krümmungen von 10 bis 20 Grad werden beobachtet, ab etwa 20 bis 25 Grad hilft ein Korsett, ab etwa 40 bis 50 Grad kommt eine Operation infrage.">
      <Etikett x={360} y={64} anker="middle">
        Wie stark ist die Krümmung?
      </Etikett>
      <Unterzeile x={360} y={96} anker="middle">
        gemessen als Winkel im Röntgenbild
      </Unterzeile>

      {BEREICHE.map((b, i) => (
        <Folge key={b.x} ab={0.5 + i * 1.3} von={0.12}>
          <Saeulchen x={b.x + b.b / 2 - b.bogen * 0.4} bogen={b.bogen} />
          <rect x={b.x} y={Y - 50} width={b.b} height="56" rx="12" fill={b.farbe} stroke={F.linie} strokeWidth="4" />
          <Etikett x={b.x + b.b / 2} y={Y + 56} anker="middle" farbe={i === 2 ? F.kupferHell : F.linie}>
            {b.titel}
          </Etikett>
          {b.unter.map((zeile, k) => (
            <Unterzeile key={zeile} x={b.x + b.b / 2} y={Y + 92 + k * 30} anker="middle">
              {zeile}
            </Unterzeile>
          ))}
        </Folge>
      ))}

      <path d={`M50 ${Y + 200} L670 ${Y + 200}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <Unterzeile x={360} y={Y + 240} anker="middle">
        Krümmung nimmt zu
      </Unterzeile>
    </Zeichnung>
  );
}
