import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Sonnenallergie (polymorphe Lichtdermatose): Oberkörper von vorn mit den typischen Stellen –
// Dekolleté, Arme, Handrücken. In Bewegung erscheinen die Knötchen nacheinander.

const DEKOLLETE: [number, number][] = [
  [346, 226],
  [374, 228],
  [360, 250],
  [352, 208],
  [369, 207],
  [360, 272],
];
const ARM: number[][] = [
  [-8, 372],
  [10, 398],
  [-6, 428],
  [9, 458],
  [-4, 488],
  [8, 516],
];

function Punkte({ punkte }: { punkte: number[][] }) {
  return (
    <g fill={F.kupfer}>
      {punkte.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />
      ))}
    </g>
  );
}

export default function SonnenbrandAllergie() {
  return (
    <Zeichnung titel="Sonnenallergie: juckende Knötchen und Bläschen an Dekolleté, Armen und Handrücken, Stunden bis Tage nach der Sonne.">
      {/* Sonne */}
      <g stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round">
        <path d="M150 82 L168 84 M138 126 L154 136 M100 148 L104 166" />
      </g>
      <circle cx="84" cy="80" r="44" fill={F.kupferHell} />

      <g transform="translate(-40 0)">
      {/* Arme und Hände */}
      <rect x="190" y="250" width="50" height="300" rx="25" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="480" y="250" width="50" height="300" rx="25" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="215" cy="566" rx="27" ry="34" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="505" cy="566" rx="27" ry="34" fill={F.creme} stroke={F.linie} strokeWidth="4" />

      {/* Hals, Kopf, Hemd */}
      <rect x="334" y="160" width="52" height="60" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M250 220 L320 204 L400 204 L470 220 L542 262 L522 342 L480 330 L480 610 L240 610 L240 330 L198 342 L178 262 Z" {...KONTUR} fill={F.petrol} />
      <path d="M320 204 L360 292 L400 204 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="360" cy="118" r="58" fill={F.creme} stroke={F.linie} strokeWidth="4" />

      {/* Ausschlag */}
      <Folge ab={0.8} von={0}>
        <Punkte punkte={DEKOLLETE} />
      </Folge>
      <Folge ab={1.8} von={0}>
        <Punkte punkte={ARM.map(([dx, y]) => [215 + dx, y])} />
        <Punkte punkte={ARM.map(([dx, y]) => [505 - dx, y])} />
      </Folge>
      <Folge ab={2.8} von={0}>
        <Punkte
          punkte={[
            [207, 556],
            [223, 572],
            [513, 556],
            [497, 572],
          ]}
        />
      </Folge>
      </g>

      <Etikett x={690} y={160} anker="end">
        Dekolleté
      </Etikett>
      <Zeiger von={[548, 170]} nach={[344, 236]} />
      <Etikett x={30} y={410}>
        Arme
      </Etikett>
      <Zeiger von={[104, 402]} nach={[156, 410]} />
      <Etikett x={690} y={490} anker="end">
        Handrücken
      </Etikett>
      <Zeiger von={[560, 502]} nach={[482, 550]} />

      <Etikett x={360} y={662} anker="middle" farbe={F.kupferHell}>
        Juckende Knötchen und Bläschen
      </Etikett>
      <Unterzeile x={360} y={694} anker="middle">
        Stunden bis Tage nach der Sonne
      </Unterzeile>
    </Zeichnung>
  );
}
