import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Mensch im Bett bei Nacht, nass geschwitzt: Tropfen an Stirn und Hals, ein feuchter Fleck auf
// dem Kissen. In Bewegung erscheinen die Schweißtropfen nacheinander.

const TROPFEN = 'M0 -14 C9 0 11 7 0 13 C-11 7 -9 0 0 -14 Z';

const STELLEN: [number, number, number][] = [
  [150, 300, 0.4],
  [196, 292, 0.9],
  [240, 322, 1.4],
  [262, 372, 1.9],
  [330, 338, 2.4],
];

export default function Nachtschweiss() {
  return (
    <Zeichnung titel="Ein Mensch liegt nachts im Bett und ist nass geschwitzt, Schweißtropfen an Stirn und Hals, das Kissen ist feucht. Von Nachtschweiß spricht man, wenn die Wäsche gewechselt werden muss und das über Wochen immer wieder vorkommt.">
      {/* Mond und Sterne */}
      <path d="M592 70 A52 52 0 1 0 648 150 A42 42 0 1 1 592 70 Z" fill={F.creme} />
      {[
        [470, 90],
        [520, 170],
        [668, 60],
        [420, 150],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={F.leise} />
      ))}

      {/* Bett */}
      <rect x="52" y="330" width="26" height="230" rx="8" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <rect x="78" y="450" width="580" height="70" rx="12" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <path d="M100 520 L100 560 M636 520 L636 560" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />

      {/* Kissen mit feuchtem Fleck */}
      <rect x="92" y="400" width="170" height="52" rx="22" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="190" cy="428" rx="46" ry="14" fill={F.kupferHell} opacity="0.7" />

      {/* Kopf und Körper unter der Decke */}
      <circle cx="184" cy="366" r="48" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d="M166 356 Q176 364 186 356" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      <path d="M232 452 C244 392 330 368 430 388 C530 406 610 420 650 452 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M300 452 C320 420 380 410 430 420" fill="none" stroke={F.petrol} strokeWidth="4" strokeLinecap="round" />

      {/* Schweißtropfen */}
      {STELLEN.map(([x, y, ab]) => (
        <Folge key={`${x}-${y}`} ab={ab} von={0}>
          <path d={TROPFEN} transform={`translate(${x} ${y})`} fill={F.kupferHell} stroke={F.linie} strokeWidth="2" />
        </Folge>
      ))}

      <Folge ab={2.8}>
        <Etikett x={330} y={236} farbe={F.kupferHell}>
          nass geschwitzt
        </Etikett>
        <Unterzeile x={330} y={266}>
          Wäsche muss gewechselt werden
        </Unterzeile>
        <Zeiger von={[324, 228]} nach={[212, 286]} />
      </Folge>

      <Folge ab={3.8}>
        <Etikett x={360} y={630} anker="middle">
          immer wieder, über Wochen
        </Etikett>
        <Unterzeile x={360} y={664} anker="middle" farbe={F.kupferHell}>
          dann abklären
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
