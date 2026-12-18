import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hautschnitt } from './haut-infekte-teile';

const KRUSTEN: [number, number, number, number][] = [
  [334, 238, 16, 10],
  [386, 240, 14, 9],
  [312, 282, 15, 10],
  [406, 286, 17, 11],
  [356, 306, 14, 9],
];

/** Gesicht mit honiggelben Krusten um Mund und Nase; darunter der Ablauf Bläschen, platzt, Kruste. */
export default function Impetigo() {
  return (
    <Zeichnung titel="Oben ein Kindergesicht mit honiggelben Krusten um Mund und Nase. Unten drei Schritte im Hautschnitt: erst ein Bläschen, das platzt, dann bildet sich eine honiggelbe Kruste">
      {/* Gesicht */}
      <ellipse cx="360" cy="200" rx="118" ry="140" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <circle cx="318" cy="160" r="9" fill={F.tief} />
      <circle cx="402" cy="160" r="9" fill={F.tief} />
      <path d="M360 168 L348 222 L370 222" fill="none" stroke={F.tief} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M330 266 Q360 282 390 266" fill="none" stroke={F.tief} strokeWidth="4" strokeLinecap="round" />
      {KRUSTEN.map(([x, y, rx, ry], i) => (
        <Folge key={x} ab={0.4 + i * 0.3}>
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={F.kupferHell} stroke={F.kupfer} strokeWidth="4" />
        </Folge>
      ))}
      <Etikett x={680} y={250} anker="end">
        um Mund
      </Etikett>
      <Unterzeile x={680} y={282} anker="end">
        und Nase
      </Unterzeile>
      <Zeiger von={[560, 262]} nach={[420, 284]} />

      {/* Ablauf */}
      <Hautschnitt x={30} y={480} b={200} h={100} />
      <path d="M90 480 Q130 420 170 480 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" opacity="0.9" />
      <Folge ab={1.6}>
        <Pfeil d="M236 450 L284 450" farbe={F.leise} />
        <Hautschnitt x={260} y={480} b={200} h={100} />
        <path d="M320 480 Q330 448 346 452 M374 452 Q390 448 400 480" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        <circle cx="360" cy="440" r="6" fill={F.kupferHell} />
        <circle cx="380" cy="426" r="5" fill={F.kupferHell} />
      </Folge>
      <Folge ab={2.6}>
        <Pfeil d="M466 450 L514 450" farbe={F.leise} />
        <Hautschnitt x={490} y={480} b={200} h={100} />
        <path d="M540 482 Q546 452 570 456 Q590 440 612 456 Q636 452 640 482 Z" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="4" strokeLinejoin="round" />
      </Folge>
      <Etikett x={130} y={630} anker="middle">
        Bläschen
      </Etikett>
      <Folge ab={1.6}>
        <Etikett x={360} y={630} anker="middle">
          platzt
        </Etikett>
      </Folge>
      <Folge ab={2.6}>
        <Etikett x={590} y={630} anker="middle" farbe={F.kupferHell}>
          Kruste
        </Etikett>
        <Unterzeile x={590} y={662} anker="middle">
          honiggelb
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
