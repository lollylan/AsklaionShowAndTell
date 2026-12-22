import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Nachsorgeplan als Zeitleiste: Jahr 1 bis 3 alle drei Monate, Jahr 4 und 5 alle sechs Monate,
// danach jährlich. Darunter die jährliche Mammographie und was ohne Beschwerden nicht nötig ist.

const Y = 250;
const TERMINE: number[] = [
  ...Array.from({ length: 12 }, (_, i) => 60 + (i + 1) * 25),
  ...Array.from({ length: 4 }, (_, i) => 360 + (i + 1) * 50),
  660,
];

export default function BrustkrebsNachsorge() {
  return (
    <Zeichnung titel="Zeitleiste der Nachsorge: in den Jahren 1 bis 3 Gespräch und Untersuchung alle drei Monate, in den Jahren 4 und 5 alle sechs Monate, danach einmal im Jahr. Dazu einmal im Jahr eine Mammographie. Tumormarker, Röntgen und CT sind ohne Beschwerden nicht nötig">
      <Etikett x={60} y={90}>
        Jahr 1–3
      </Etikett>
      <Unterzeile x={60} y={122}>
        alle 3 Monate
      </Unterzeile>
      <Etikett x={370} y={90}>
        Jahr 4–5
      </Etikett>
      <Unterzeile x={370} y={122}>
        alle 6 Monate
      </Unterzeile>
      <Etikett x={570} y={90}>
        danach
      </Etikett>
      <Unterzeile x={570} y={122}>
        jährlich
      </Unterzeile>

      <path d={`M360 150 L360 ${Y + 40} M560 150 L560 ${Y + 40}`} stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" />
      <Wachsen d={`M60 ${Y} L676 ${Y}`} farbe={F.linie} breite={4} dauer={2.4} />
      {TERMINE.map((x, i) => (
        <Folge key={x} ab={0.3 + i * 0.13} dauer={0.4}>
          <circle cx={x} cy={Y} r="9" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </Folge>
      ))}
      <Unterzeile x={60} y={Y - 30}>
        Gespräch und Untersuchung
      </Unterzeile>

      <Folge ab={2.8}>
        <Etikett x={60} y={400}>
          Mammographie
        </Etikett>
        <Unterzeile x={60} y={432}>
          einmal im Jahr
        </Unterzeile>
        {[160, 260, 360, 460, 560, 660].map((x) => (
          <rect key={x} x={x - 13} y={458} width="26" height="26" rx="6" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        ))}
      </Folge>

      <path d="M60 540 L660 540" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Folge ab={3.6}>
        <Etikett x={60} y={604} farbe={F.leise}>
          Ohne Beschwerden nicht nötig
        </Etikett>
        <Unterzeile x={60} y={640}>
          Tumormarker, Röntgen, CT
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
