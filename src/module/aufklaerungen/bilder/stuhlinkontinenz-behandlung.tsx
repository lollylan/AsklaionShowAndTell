import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

interface Stufe {
  x: number;
  y: number;
  breite: number;
  hoehe: number;
  name: string;
  text: string;
  ab: number;
}

/** Von unten nach oben: Jede Stufe kommt dazu, wenn die darunter nicht reicht. */
const STUFEN: Stufe[] = [
  { x: 40, y: 452, breite: 640, hoehe: 150, name: 'Geformter Stuhl', text: 'Ballaststoffe, Flohsamen, bei Bedarf Medikamente', ab: 0.4 },
  { x: 100, y: 272, breite: 520, hoehe: 150, name: 'Beckenboden trainieren', text: 'mit Anleitung, auch mit Biofeedback', ab: 1.6 },
  { x: 160, y: 92, breite: 400, hoehe: 150, name: 'Spezialzentrum', text: 'Schrittmacher oder Operation', ab: 2.8 },
];

/** Die Behandlung in drei Stufen, die Grundlage unten. */
export default function StuhlinkontinenzBehandlung() {
  return (
    <Zeichnung titel="Drei Stufen der Behandlung, von unten nach oben: zuerst ein geformter Stuhl durch Ballaststoffe, Flohsamen und bei Bedarf Medikamente; dann Beckenbodentraining mit Anleitung, auch mit Biofeedback; zuletzt im Spezialzentrum ein Schrittmacher für die Beckennerven oder eine Operation">
      {STUFEN.map((s, i) => (
        <Folge key={s.name} ab={s.ab}>
          <rect
            x={s.x}
            y={s.y}
            width={s.breite}
            height={s.hoehe}
            rx="22"
            fill={i === 0 ? F.petrol : F.petrolDunkel}
            stroke={i === 0 ? F.linie : F.leise}
            strokeWidth={i === 0 ? 4 : 2}
          />
          <circle cx={s.x + 58} cy={s.y + 50} r="26" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
          <text x={s.x + 58} y={s.y + 59} textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie}>
            {i + 1}
          </text>
          <Etikett x={s.x + 100} y={s.y + 59}>
            {s.name}
          </Etikett>
          <Unterzeile x={s.x + 32} y={s.y + 114} farbe={F.linie}>
            {s.text}
          </Unterzeile>
        </Folge>
      ))}

      <Folge ab={1.2}>
        <Pfeil d="M70 440 L70 398" farbe={F.kupferHell} breite={5} />
      </Folge>
      <Folge ab={2.4}>
        <Pfeil d="M130 260 L130 218" farbe={F.kupferHell} breite={5} />
      </Folge>

      <Unterzeile x={360} y={660} anker="middle">
        Die nächste Stufe kommt dazu, wenn es nicht reicht
      </Unterzeile>
    </Zeichnung>
  );
}
