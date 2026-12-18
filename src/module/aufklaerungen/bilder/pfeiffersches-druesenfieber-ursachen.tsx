import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Kleines Virus um (x, y). */
function Virus({ x, y, r = 12 }: { x: number; y: number; r?: number }) {
  const zacken = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <g>
      {zacken.map((w) => (
        <line
          key={w}
          x1={x + Math.cos(w) * r}
          y1={y + Math.sin(w) * r}
          x2={x + Math.cos(w) * (r + 7)}
          y2={y + Math.sin(w) * (r + 7)}
          stroke={F.kupfer}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      <circle cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
    </g>
  );
}

const ACHSE_Y = 540;

/** Ansteckung über Speichel (Kuss, gemeinsames Glas) und Zeitverlauf: Wochen ohne Beschwerden, krank, lange müde. */
export default function PfeifferschesDruesenfieberUrsachen() {
  return (
    <Zeichnung titel="Oben: Das Virus steckt im Speichel und wird beim Küssen und über gemeinsame Gläser weitergegeben. Unten eine Zeitachse: nach der Ansteckung vergehen vier bis sechs Wochen ohne Beschwerden, dann ist man krank, danach oft noch wochenlang müde">
      <Etikett x={360} y={70} anker="middle">
        Ansteckung über Speichel
      </Etikett>

      {/* Lippen: Küssen */}
      <g transform="translate(200 250)">
        <path d="M-90 0 Q-46 -46 0 -20 Q46 -46 90 0 Q46 52 0 46 Q-46 52 -90 0 Z" {...KONTUR} fill={F.kupferHell} />
        <path d="M-90 0 Q0 14 90 0" {...KONTUR} />
      </g>
      <Unterzeile x={200} y={370} anker="middle">
        Küssen
      </Unterzeile>

      {/* Glas mit zwei Strohhalmen: gemeinsam trinken */}
      <g transform="translate(0 50)">
        <path d="M470 150 L492 160 L540 70" {...KONTUR} strokeWidth="6" />
        <path d="M552 160 L572 150 L600 74" {...KONTUR} strokeWidth="6" />
        <path d="M454 140 L606 140 L590 290 L470 290 Z" {...KONTUR} fill={F.petrolDunkel} />
        <path d="M460 190 L600 190 L590 290 L470 290 Z" fill={F.petrolHell} />
        <path d="M454 140 L606 140 L590 290 L470 290 Z" {...KONTUR} />
      </g>
      <Unterzeile x={530} y={370} anker="middle">
        gemeinsame Gläser
      </Unterzeile>

      <Folge ab={0.8}>
        <Virus x={330} y={230} />
        <Virus x={390} y={270} r={9} />
        <Virus x={350} y={302} r={10} />
      </Folge>

      {/* Zeitachse */}
      <circle cx="80" cy={ACHSE_Y} r="12" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <Wachsen d={`M96 ${ACHSE_Y} L328 ${ACHSE_Y}`} farbe={F.leise} breite={5} dauer={1.6} ab={1.6} />
      <Unterzeile x={210} y={ACHSE_Y - 34} anker="middle">
        4 bis 6 Wochen
      </Unterzeile>

      <Wachsen d={`M340 ${ACHSE_Y} L460 ${ACHSE_Y}`} farbe={F.kupfer} breite={26} dauer={1} ab={3.2} kappe="butt" />
      <Wachsen d={`M460 ${ACHSE_Y} L650 ${ACHSE_Y}`} farbe={F.kupferHell} breite={10} dauer={1.6} ab={4.2} />

      <Folge ab={3.2}>
        <Etikett x={400} y={ACHSE_Y - 34} anker="middle" farbe={F.kupferHell}>
          krank
        </Etikett>
      </Folge>
      <Folge ab={4.4}>
        <Unterzeile x={650} y={ACHSE_Y + 56} anker="end">
          danach oft lange müde
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={660} anker="middle">
        Fast alle Erwachsenen hatten das Virus schon
      </Unterzeile>
    </Zeichnung>
  );
}
