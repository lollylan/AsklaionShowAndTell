import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Ansteckung: Zwei Menschen lange im selben geschlossenen Raum, die hustende Person gibt feinste
// Tröpfchen in die Luft ab. Darunter, worüber man sich nicht ansteckt. In Bewegung wandern die
// Tröpfchen durch den Raum.

const LUFT = 'M205 232 C290 190 380 270 500 226';
const LUFT_2 = 'M205 246 C300 290 400 220 500 262';
const TROPFEN: [number, number][] = [
  [228, 228],
  [262, 212],
  [270, 256],
  [310, 226],
  [336, 268],
  [362, 232],
  [404, 250],
  [436, 222],
  [470, 250],
];

function Mensch({ x, farbe }: { x: number; farbe: string }) {
  return (
    <g>
      <path d={`M${x - 70} 400 C${x - 70} 320 ${x - 40} 290 ${x} 290 C${x + 40} 290 ${x + 70} 320 ${x + 70} 400 Z`} fill={farbe} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <circle cx={x} cy={236} r="42" fill={farbe} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

function Nein({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 52} ${y + 52} L${x + 52} ${y - 52}`} stroke={F.leise} strokeWidth="5" strokeLinecap="round" />;
}

export default function TuberkuloseAnsteckung() {
  const y = 560;
  return (
    <Zeichnung titel="Ansteckung mit Tuberkulose: Eine hustende Person gibt winzige Tröpfchen in die Luft ab, eine zweite atmet sie ein – meist erst nach vielen Stunden im selben geschlossenen Raum. Nicht übertragen wird Tuberkulose über Geschirr, Kleidung oder Türklinken.">
      {/* Raum */}
      <rect x="50" y="130" width="620" height="270" rx="14" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <Mensch x={150} farbe={F.kupfer} />
      <Mensch x={560} farbe={F.petrol} />
      {TROPFEN.map(([tx, ty], i) => (
        <Folge key={`${tx}-${ty}`} ab={0.3 + i * 0.25} von={0}>
          <circle cx={tx} cy={ty} r="5" fill={F.kupferHell} />
        </Folge>
      ))}
      <Fluss d={LUFT} farbe={F.kupferHell} breite={6} dauer={2.2} />
      <Fluss d={LUFT_2} farbe={F.kupferHell} breite={6} dauer={2.6} ab={0.6} />

      <Etikett x={360} y={70} anker="middle" farbe={F.kupferHell}>
        Viele Stunden im selben Raum
      </Etikett>
      <Unterzeile x={360} y={102} anker="middle">
        winzige Tröpfchen in der Luft
      </Unterzeile>

      <Etikett x={360} y={470} anker="middle">
        Keine Ansteckung über
      </Etikett>

      {/* Tasse */}
      <path d={`M90 ${y - 32} L170 ${y - 32} L160 ${y + 36} L100 ${y + 36} Z`} {...KONTUR} fill={F.petrol} />
      <path d={`M170 ${y - 16} C200 ${y - 16} 200 ${y + 20} 164 ${y + 20}`} {...KONTUR} />
      <Nein x={136} y={y} />

      {/* Hemd */}
      <path
        d={`M330 ${y - 40} L300 ${y - 26} L282 ${y + 2} L306 ${y + 14} L314 ${y + 2} L314 ${y + 40} L406 ${y + 40} L406 ${y + 2} L414 ${y + 14} L438 ${y + 2} L420 ${y - 26} L390 ${y - 40} C380 ${y - 24} 340 ${y - 24} 330 ${y - 40} Z`}
        {...KONTUR}
        fill={F.petrol}
      />
      <Nein x={360} y={y} />

      {/* Türklinke */}
      <rect x="548" y={y - 44} width="30" height="88" rx="8" {...KONTUR} fill={F.petrol} />
      <path d={`M563 ${y - 8} L632 ${y - 8}`} stroke={F.linie} strokeWidth="14" strokeLinecap="round" />
      <circle cx="563" cy={y + 22} r="5" fill={F.linie} />
      <Nein x={590} y={y} />

      <Unterzeile x={136} y={660} anker="middle">
        Geschirr
      </Unterzeile>
      <Unterzeile x={360} y={660} anker="middle">
        Kleidung
      </Unterzeile>
      <Unterzeile x={590} y={660} anker="middle">
        Türklinken
      </Unterzeile>
    </Zeichnung>
  );
}
