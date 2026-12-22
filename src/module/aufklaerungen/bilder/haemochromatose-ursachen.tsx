import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Ein Mensch mit seinen zwei Genkopien darunter; true = verändert. */
function Mensch({ x, y, gene, krank = false }: { x: number; y: number; gene: [boolean, boolean]; krank?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="24" fill={F.petrolHell} stroke={krank ? F.kupfer : F.linie} strokeWidth="4" />
      <path
        d="M-34 84 C-34 46 -20 34 0 34 C20 34 34 46 34 84 Z"
        fill={F.petrolHell}
        stroke={krank ? F.kupfer : F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {gene.map((veraendert, i) => (
        <rect
          key={i}
          x={i === 0 ? -24 : 6}
          y="98"
          width="18"
          height="46"
          rx="9"
          fill={veraendert ? F.kupfer : F.creme}
          stroke={F.linie}
          strokeWidth="3"
        />
      ))}
    </g>
  );
}

const KINDER: { x: number; gene: [boolean, boolean] }[] = [
  { x: 120, gene: [true, true] },
  { x: 280, gene: [true, false] },
  { x: 440, gene: [false, true] },
  { x: 600, gene: [false, false] },
];

/** Vererbung: Beide Eltern tragen ein verändertes Gen; nur wer zwei erbt, kann erkranken. */
export default function HaemochromatoseUrsachen() {
  return (
    <Zeichnung titel="Erbgang: Oben zwei gesunde Eltern, die jeweils ein verändertes und ein unverändertes Gen tragen. Unten vier mögliche Kinder: eines mit zwei veränderten Genen kann erkranken, zwei tragen ein verändertes Gen und bleiben gesund, können es aber weitergeben, eines hat keines geerbt">
      <Etikett x={360} y={52} anker="middle">
        Eltern: je ein verändertes Gen
      </Etikett>
      <Mensch x={240} y={110} gene={[true, false]} />
      <Mensch x={480} y={110} gene={[false, true]} />

      {/* Weitergabe an die Kinder */}
      {KINDER.map((k, i) => (
        <g key={k.x}>
          <Wachsen d={`M360 276 L360 316 L${k.x} 316 L${k.x} 352`} farbe={F.leise} breite={3} dauer={0.8} ab={1.0 + i * 0.7} />
          <Folge ab={1.4 + i * 0.7}>
            <Mensch x={k.x} y={390} gene={k.gene} krank={i === 0} />
          </Folge>
        </g>
      ))}

      <Folge ab={4.2}>
        <Etikett x={120} y={590} anker="middle" farbe={F.kupferHell}>
          zwei Gene
        </Etikett>
        <Unterzeile x={120} y={620} anker="middle">
          kann erkranken
        </Unterzeile>

        <path d="M240 566 L240 576 L480 576 L480 566" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={360} y={612} anker="middle">
          ein Gen
        </Etikett>
        <Unterzeile x={360} y={642} anker="middle">
          gesund, gibt es weiter
        </Unterzeile>

        <Etikett x={600} y={590} anker="middle">
          kein Gen
        </Etikett>
        <Unterzeile x={600} y={620} anker="middle">
          gesund
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={696} anker="middle">
        Geschwister, Eltern und Kinder testen lassen
      </Unterzeile>
    </Zeichnung>
  );
}
