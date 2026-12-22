import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Essen und Trinken auf Reisen: links, was sicher ist (verschlossene Flasche, frisch Gekochtes,
// selbst geschältes Obst), rechts, was man besser meidet (Leitungswasser und Eiswürfel, Salat und
// Rohes, Speiseeis). Unten das Händewaschen. In Bewegung erscheinen die Zeilen nacheinander.

const LINKS = 190;
const RECHTS = 530;
const REIHEN = [170, 320, 470];

function Strich({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 56} ${y + 48} L${x + 56} ${y - 48}`} stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />;
}

function Flasche({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 20} ${y + 50} L${x - 20} ${y - 14} Q${x - 20} ${y - 26} ${x - 9} ${y - 32} L${x - 9} ${y - 44} L${x + 9} ${y - 44} L${x + 9} ${y - 32} Q${x + 20} ${y - 26} ${x + 20} ${y - 14} L${x + 20} ${y + 50} Z`} {...KONTUR} fill={F.petrolHell} />
      <rect x={x - 12} y={y - 56} width="24" height="14" rx="4" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      <rect x={x - 20} y={y - 4} width="40" height="26" fill={F.creme} />
    </g>
  );
}

function Schuessel({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[-24, 0, 24].map((d) => (
        <path key={d} d={`M${x + d} ${y - 12} q-8 -9 0 -18 t0 -18`} fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      ))}
      <path d={`M${x - 58} ${y} L${x + 58} ${y} Q${x + 50} ${y + 50} ${x} ${y + 50} Q${x - 50} ${y + 50} ${x - 58} ${y} Z`} {...KONTUR} fill={F.petrol} />
    </g>
  );
}

function Frucht({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x - 8} cy={y} r="38" {...KONTUR} fill={F.kupferHell} />
      <path d={`M${x - 8} ${y - 38} A38 38 0 0 1 ${x + 30} ${y}`} fill="none" stroke={F.creme} strokeWidth="12" strokeLinecap="round" />
      <path d={`M${x + 30} ${y} C${x + 62} ${y + 4} ${x + 40} ${y + 40} ${x + 62} ${y + 48}`} fill="none" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
    </g>
  );
}

function Hahn({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 60} ${y - 30} L${x - 10} ${y - 30} Q${x + 14} ${y - 30} ${x + 14} ${y - 6} L${x + 14} ${y + 4}`} fill="none" stroke={F.linie} strokeWidth="20" strokeLinecap="butt" />
      <path d={`M${x - 60} ${y - 30} L${x - 10} ${y - 30} Q${x + 14} ${y - 30} ${x + 14} ${y - 6} L${x + 14} ${y + 4}`} fill="none" stroke={F.petrolHell} strokeWidth="12" strokeLinecap="butt" />
      <path d={`M${x - 30} ${y - 40} L${x - 30} ${y - 54} M${x - 46} ${y - 54} L${x - 14} ${y - 54}`} {...KONTUR} />
      <path d={`M${x + 14} ${y + 16} q-9 14 0 22 q9 -8 0 -22 Z`} fill={F.leise} />
      <rect x={x + 30} y={y + 14} width="34" height="34" rx="6" transform={`rotate(12 ${x + 47} ${y + 31})`} fill={F.creme} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

function Salat({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 46} ${y} Q${x - 36} ${y - 40} ${x - 14} ${y - 18} Q${x - 4} ${y - 50} ${x + 16} ${y - 22} Q${x + 38} ${y - 42} ${x + 46} ${y} Z`} {...KONTUR} fill={F.petrolHell} />
      <path d={`M${x - 58} ${y} L${x + 58} ${y} Q${x + 50} ${y + 50} ${x} ${y + 50} Q${x - 50} ${y + 50} ${x - 58} ${y} Z`} {...KONTUR} fill={F.petrol} />
    </g>
  );
}

function Eis({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 26} ${y - 2} L${x} ${y + 54} L${x + 26} ${y - 2} Z`} {...KONTUR} fill={F.kupferHell} />
      <circle cx={x - 12} cy={y - 16} r="22" {...KONTUR} fill={F.creme} />
      <circle cx={x + 14} cy={y - 22} r="22" {...KONTUR} fill={F.petrolHell} />
    </g>
  );
}

export default function ReisedurchfallVorbeugen() {
  const [a, b, c] = REIHEN;
  return (
    <Zeichnung titel="Links, was auf Reisen sicher ist: Wasser aus verschlossenen Flaschen, frisch gekochtes heißes Essen, selbst geschältes Obst. Rechts, was man besser meidet: Leitungswasser und Eiswürfel, Salat und Rohes, Speiseeis. Unten: oft die Hände waschen.">
      <g className="zeichnung__aufrecht">
        <circle cx={LINKS - 76} cy="62" r="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d={`M${LINKS - 86} 63 L${LINKS - 79} 71 L${LINKS - 65} 54`} {...KONTUR} strokeWidth="5" />
      </g>
      <Etikett x={LINKS - 44} y={72}>
        Gut
      </Etikett>
      <circle cx={RECHTS - 116} cy="62" r="20" fill="none" stroke={F.kupfer} strokeWidth="5" />
      <path d={`M${RECHTS - 126} 52 L${RECHTS - 106} 72 M${RECHTS - 106} 52 L${RECHTS - 126} 72`} stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
      <Etikett x={RECHTS - 84} y={72} farbe={F.kupferHell}>
        Besser nicht
      </Etikett>
      <path d="M360 100 L360 572" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Folge ab={0.4}>
        <Flasche x={LINKS} y={a} />
        <Unterzeile x={LINKS} y={a + 84} anker="middle" farbe={F.linie}>
          Flasche, verschlossen
        </Unterzeile>
        <Hahn x={RECHTS} y={a} />
        <Strich x={RECHTS} y={a} />
        <Unterzeile x={RECHTS} y={a + 84} anker="middle" farbe={F.linie}>
          Leitungswasser, Eiswürfel
        </Unterzeile>
      </Folge>
      <Folge ab={1.6}>
        <Schuessel x={LINKS} y={b} />
        <Unterzeile x={LINKS} y={b + 84} anker="middle" farbe={F.linie}>
          frisch gekocht, heiß
        </Unterzeile>
        <Salat x={RECHTS} y={b} />
        <Strich x={RECHTS} y={b} />
        <Unterzeile x={RECHTS} y={b + 84} anker="middle" farbe={F.linie}>
          Salat, Rohes
        </Unterzeile>
      </Folge>
      <Folge ab={2.8}>
        <Frucht x={LINKS} y={c} />
        <Unterzeile x={LINKS} y={c + 84} anker="middle" farbe={F.linie}>
          selbst geschält
        </Unterzeile>
        <Eis x={RECHTS} y={c} />
        <Strich x={RECHTS} y={c} />
        <Unterzeile x={RECHTS} y={c + 84} anker="middle" farbe={F.linie}>
          Speiseeis
        </Unterzeile>
      </Folge>

      <Folge ab={4}>
        <Etikett x={360} y={632} anker="middle">
          Oft Hände waschen
        </Etikett>
        <Unterzeile x={360} y={664} anker="middle">
          vor dem Essen, nach der Toilette
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
