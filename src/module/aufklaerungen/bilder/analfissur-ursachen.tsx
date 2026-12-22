import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

interface Station {
  x: number;
  y: number;
  name: string;
  text: string;
  wichtig?: boolean;
}

const STATIONEN: Station[] = [
  { x: 360, y: 190, name: 'Riss', text: 'reißt wieder auf', wichtig: true },
  { x: 578, y: 380, name: 'Schmerz', text: 'beim Stuhlgang' },
  { x: 360, y: 570, name: 'Krampf', text: 'im Schließmuskel' },
  { x: 142, y: 380, name: 'Durchblutung', text: 'nimmt ab' },
];

/** Bögen von Station zu Station auf einem Kreis um (360, 380) mit Radius 190. */
const BOEGEN = [
  'M482 234 A190 190 0 0 1 528 291',
  'M528 469 A190 190 0 0 1 482 526',
  'M238 526 A190 190 0 0 1 192 469',
  'M192 291 A190 190 0 0 1 238 234',
];

/** Teufelskreis der Analfissur: Riss, Schmerz, Krampf, schlechte Durchblutung – und der Ausweg. */
export default function AnalfissurUrsachen() {
  return (
    <Zeichnung titel="Teufelskreis: Harter Stuhl reißt die Haut ein. Der Riss schmerzt, der Schließmuskel verkrampft, die Durchblutung nimmt ab, der Riss heilt nicht und reißt wieder auf. Ausweg: weicher Stuhl und eine Salbe, die den Muskel lockert">
      <Etikett x={30} y={66}>
        Harter Stuhl, Pressen
      </Etikett>
      <Pfeil d="M336 58 C372 62 388 92 384 138" farbe={F.leise} breite={4} />

      {STATIONEN.map((s, i) => (
        <Folge key={s.name} ab={0.5 + i * 1.1}>
          <rect
            x={s.x - 105}
            y={s.y - 42}
            width="210"
            height="84"
            rx="18"
            fill={F.petrolDunkel}
            stroke={s.wichtig ? F.kupfer : F.leise}
            strokeWidth={s.wichtig ? 4 : 2}
          />
          <Etikett x={s.x} y={s.y - 4} anker="middle" farbe={s.wichtig ? F.kupferHell : F.linie}>
            {s.name}
          </Etikett>
          <Unterzeile x={s.x} y={s.y + 26} anker="middle">
            {s.text}
          </Unterzeile>
        </Folge>
      ))}
      {BOEGEN.map((d, i) => (
        <Folge key={d} ab={1.1 + i * 1.1}>
          <Pfeil d={d} farbe={F.kupferHell} breite={6} />
        </Folge>
      ))}

      <Etikett x={360} y={389} anker="middle">
        Teufelskreis
      </Etikett>

      <Folge ab={5.4}>
        <Etikett x={360} y={668} anker="middle">
          Ausweg: weicher Stuhl
        </Etikett>
        <Unterzeile x={360} y={700} anker="middle">
          und eine Salbe, die den Muskel lockert
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
