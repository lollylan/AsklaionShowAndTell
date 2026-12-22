import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Fuß von oben, die Zehen zeigen nach oben. Zwischen den Mittelfußknochen laufen die Nerven
// zu den Zehen; der zwischen dritter und vierter Zehe ist verdickt (Kupfer).

/** Anfang (am Mittelfuß) und Köpfchen der fünf Mittelfußknochen, große Zehe links. */
const KNOCHEN: [number, number, number, number][] = [
  [158, 470, 124, 282],
  [196, 462, 178, 262],
  [234, 462, 232, 266],
  [272, 468, 286, 282],
  [306, 480, 334, 310],
];
/** Zehen: vom Grundgelenk zur Spitze, mit Breite. */
const ZEHEN: [number, number, number, number, number][] = [
  [118, 244, 108, 130, 44],
  [174, 228, 168, 112, 28],
  [232, 232, 234, 122, 28],
  [290, 250, 298, 150, 26],
  [340, 280, 354, 200, 24],
];
/** Gesunde Nerven zwischen den Knochen, jeweils mit Gabel zu zwei Zehen. */
const NERVEN = ['M178 470 L150 290 M150 290 L138 220 M150 290 L166 216', 'M216 468 L206 280 M206 280 L190 210 M206 280 L220 212', 'M292 478 L314 314 M314 314 L306 244 M314 314 L330 270'];

export default function MortonNeurom() {
  return (
    <Zeichnung titel="Ein Fuß von oben. Zwischen den Mittelfußknochen laufen feine Nerven zu den Zehen. Zwischen der dritten und vierten Zehe ist der Nerv verdickt, das Morton-Neurom. Von dort schießt der Schmerz in die beiden Zehen">
      {/* Umriss des Fußes */}
      <path
        d="M230 700 C160 700 150 640 158 580 C164 520 96 440 84 320 C74 200 70 96 112 84 C200 60 330 100 384 190 C410 240 392 360 360 440 C330 520 330 600 322 646 C314 692 280 700 230 700 Z"
        fill={F.petrolDunkel}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Knochen */}
      {KNOCHEN.map(([x1, y1, x2, y2]) => (
        <g key={x1}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={F.creme} strokeWidth="22" strokeLinecap="round" />
          <circle cx={x2} cy={y2} r="15" fill={F.creme} />
        </g>
      ))}
      {ZEHEN.map(([x1, y1, x2, y2, b]) => (
        <line key={x1} x1={x1} y1={y1} x2={x2} y2={y2} stroke={F.creme} strokeWidth={b - 8} strokeLinecap="round" opacity="0.85" />
      ))}
      {/* Nerven */}
      {NERVEN.map((d) => (
        <path key={d} d={d} fill="none" stroke={F.petrolHell} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <path d="M254 466 L260 284" fill="none" stroke={F.petrolHell} strokeWidth="5" strokeLinecap="round" />
      {/* der verdickte Nerv und der Schmerz in die Zehen */}
      <circle className="morton-neurom-schmerz" cx="260" cy="286" r="36" fill={F.kupfer} opacity="0.4" />
      <Wachsen d="M260 270 L250 196" farbe={F.kupfer} breite={6} ab={1.6} dauer={0.8} />
      <Wachsen d="M260 270 L278 214" farbe={F.kupfer} breite={6} ab={1.6} dauer={0.8} />
      <ellipse cx="260" cy="290" rx="13" ry="24" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />

      <Folge ab={0.8}>
        <Etikett x={440} y={250} farbe={F.kupferHell}>
          Nerv verdickt
        </Etikett>
        <Unterzeile x={440} y={284}>
          zwischen 3. und 4. Zehe
        </Unterzeile>
        <Zeiger von={[432, 262]} nach={[276, 290]} />
      </Folge>
      <Folge ab={2.4}>
        <Etikett x={440} y={130}>
          Schmerz, Kribbeln
        </Etikett>
        <Unterzeile x={440} y={164}>
          in zwei Zehen
        </Unterzeile>
        <Zeiger von={[432, 140]} nach={[282, 200]} />
      </Folge>
      <Folge ab={3.2}>
        <Unterzeile x={440} y={420}>
          Mittelfußknochen
        </Unterzeile>
        <Zeiger von={[432, 414]} nach={[296, 400]} />
        <Unterzeile x={440} y={500}>
          gesunder Nerv
        </Unterzeile>
        <Zeiger von={[432, 494]} nach={[300, 440]} />
      </Folge>
    </Zeichnung>
  );
}
