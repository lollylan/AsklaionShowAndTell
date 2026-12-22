import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Körper von vorn mit den tastbaren Lymphknotenstationen (Hals, Achsel, Leiste) und den
// Lymphbahnen dazwischen; rechts ein Lymphknoten vergrößert als Filter, in dem Erreger hängen
// bleiben. In Bewegung fließt die Lymphe von Armen und Beinen zur Mitte.

const BAHNEN = [
  'M100 462 L160 274 L236 226',
  'M400 462 L340 274 L264 226',
  'M197 700 L205 528 L244 400 L242 226',
  'M303 700 L295 528 L256 400 L258 226',
];

const KNOTEN: [number, number][] = [
  [237, 168],
  [263, 168],
  [234, 190],
  [266, 190],
  [160, 270],
  [174, 288],
  [340, 270],
  [326, 288],
  [204, 524],
  [218, 540],
  [296, 524],
  [282, 540],
];

function Glied({ d, breite }: { d: string; breite: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={F.linie} strokeWidth={breite + 8} />
      <path d={d} stroke={F.petrolDunkel} strokeWidth={breite} />
    </g>
  );
}

export default function GeschwolleneLymphknoten() {
  return (
    <Zeichnung titel="Körper von vorn mit Lymphknoten am Hals, in den Achseln und in den Leisten, verbunden durch Lymphbahnen. Rechts ein Lymphknoten vergrößert: Er filtert die Lymphe und fängt Erreger ab.">
      {/* Körper */}
      <Glied d="M152 250 L100 470" breite={40} />
      <Glied d="M348 250 L400 470" breite={40} />
      <Glied d="M203 520 L196 730" breite={74} />
      <Glied d="M297 520 L304 730" breite={74} />
      <path d="M140 240 Q140 210 180 204 L320 204 Q360 210 360 240 L346 540 L154 540 Z" {...KONTUR} fill={F.petrolDunkel} />
      <rect x="226" y="150" width="48" height="60" fill={F.petrol} />
      <path d="M226 154 L226 204 M274 154 L274 204" {...KONTUR} />
      <ellipse cx="250" cy="100" rx="52" ry="62" fill={F.petrol} stroke={F.linie} strokeWidth="4" />

      {/* Lymphbahnen */}
      {BAHNEN.map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke={F.petrolHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <Fluss d={d} farbe={F.linie} breite={6} dauer={2.2} />
        </g>
      ))}

      {/* Lymphknoten */}
      {KNOTEN.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="9" ry="7" fill={F.kupferHell} stroke={F.linie} strokeWidth="2" />
      ))}

      <Folge ab={0.6}>
        <Etikett x={440} y={130}>
          Hals
        </Etikett>
        <Zeiger von={[434, 122]} nach={[276, 168]} />
      </Folge>
      <Folge ab={1.4}>
        <Etikett x={440} y={230}>
          Achsel
        </Etikett>
        <Zeiger von={[434, 222]} nach={[352, 268]} />
      </Folge>
      <Folge ab={2.2}>
        <Etikett x={440} y={610}>
          Leiste
        </Etikett>
        <Zeiger von={[434, 602]} nach={[308, 526]} />
      </Folge>

      {/* Lymphknoten vergrößert */}
      <Folge ab={3.2}>
        <Etikett x={570} y={330} anker="middle" farbe={F.kupferHell}>
          Filter der Abwehr
        </Etikett>
        <Pfeil d="M456 410 L494 410" farbe={F.petrolHell} />
        <Pfeil d="M646 410 L690 410" farbe={F.petrolHell} />
        <path d="M500 410 C500 366 540 352 572 356 C612 360 642 382 642 410 C642 438 612 460 572 464 C540 468 500 454 500 410 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        {[
          [530, 398],
          [548, 430],
          [574, 384],
          [596, 420],
          [616, 400],
          [570, 444],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill={F.creme} />
        ))}
        {[
          [540, 410],
          [584, 404],
          [604, 436],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={F.kupfer} stroke={F.tief} strokeWidth="2" />
        ))}
        <Unterzeile x={570} y={506} anker="middle">
          fängt Erreger ab
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
