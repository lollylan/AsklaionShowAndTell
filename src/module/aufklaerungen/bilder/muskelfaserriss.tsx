import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Drei Muskeln nebeneinander: Zerrung (Fasern überdehnt, aber heil), Faserriss (ein Teil der
// Fasern gerissen, Bluterguss), Muskelriss (ganz durchtrennt, selten). In Bewegung erscheinen
// die drei Stufen nacheinander.

const OBEN = 170;
const UNTEN = 500;
const FASERN = [-36, -18, 0, 18, 36];

function spindel(x: number, oben = OBEN, unten = UNTEN, bauch = 74): string {
  const m1 = oben + (unten - oben) * 0.22;
  const m2 = oben + (unten - oben) * 0.78;
  return `M${x} ${oben} C${x + bauch} ${m1} ${x + bauch} ${m2} ${x} ${unten} C${x - bauch} ${m2} ${x - bauch} ${m1} ${x} ${oben} Z`;
}

function faser(x: number, d: number, oben = OBEN, unten = UNTEN): string {
  const mitte = (oben + unten) / 2;
  return `M${x} ${oben + 26} Q${x + d * 1.9} ${mitte} ${x} ${unten - 26}`;
}

function Sehnen({ x }: { x: number }) {
  return (
    <g stroke={F.creme} strokeWidth="14" strokeLinecap="round">
      <path d={`M${x} ${OBEN - 44} L${x} ${OBEN + 8}`} />
      <path d={`M${x} ${UNTEN - 8} L${x} ${UNTEN + 44}`} />
    </g>
  );
}

function Muskel({ x, art }: { x: number; art: 'zerrung' | 'faserriss' | 'riss' }) {
  const mitte = (OBEN + UNTEN) / 2;
  if (art === 'riss') {
    // zwei getrennte Stümpfe, dazwischen der Bluterguss
    return (
      <g>
        <Sehnen x={x} />
        <ellipse cx={x} cy={mitte} rx="50" ry="40" fill={F.kupfer} opacity="0.55" />
        <path d={`M${x} ${OBEN} C${x + 70} ${OBEN + 50} ${x + 74} ${mitte - 70} ${x + 40} ${mitte - 34} L${x + 14} ${mitte - 46} L${x - 10} ${mitte - 30} L${x - 38} ${mitte - 44} C${x - 74} ${mitte - 70} ${x - 70} ${OBEN + 50} ${x} ${OBEN} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${x} ${UNTEN} C${x + 70} ${UNTEN - 50} ${x + 74} ${mitte + 70} ${x + 40} ${mitte + 36} L${x + 12} ${mitte + 48} L${x - 12} ${mitte + 32} L${x - 38} ${mitte + 46} C${x - 74} ${mitte + 70} ${x - 70} ${UNTEN - 50} ${x} ${UNTEN} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      </g>
    );
  }
  return (
    <g>
      <Sehnen x={x} />
      <path d={spindel(x)} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {art === 'zerrung' && <ellipse cx={x} cy={mitte} rx="44" ry="60" fill={F.kupferHell} opacity="0.45" />}
      {FASERN.map((d) => (
        <path key={d} d={faser(x, d)} fill="none" stroke={F.petrolDunkel} strokeWidth="4" strokeLinecap="round" />
      ))}
      {art === 'faserriss' && (
        <g>
          <ellipse cx={x + 30} cy={mitte} rx="40" ry="34" fill={F.kupfer} opacity="0.55" />
          <path d={`M${x + 56} ${mitte - 16} L${x + 26} ${mitte - 6} L${x + 6} ${mitte + 2} L${x + 28} ${mitte + 10} L${x + 56} ${mitte + 18} Z`} fill={F.tief} stroke={F.kupfer} strokeWidth="4" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
}

const SPALTEN = [
  { x: 125, art: 'zerrung' as const, titel: 'Zerrung', unter: ['überdehnt,', 'Fasern heil'] },
  { x: 360, art: 'faserriss' as const, titel: 'Faserriss', unter: ['Fasern gerissen,', 'Bluterguss'] },
  { x: 595, art: 'riss' as const, titel: 'Muskelriss', unter: ['ganz durch,', 'eher selten'] },
];

export default function Muskelfaserriss() {
  return (
    <Zeichnung titel="Drei Muskeln im Vergleich. Bei der Zerrung ist der Muskel überdehnt, die Fasern sind heil. Beim Faserriss ist ein Teil der Fasern gerissen, es entsteht ein Bluterguss. Beim seltenen Muskelriss ist der Muskel ganz durchtrennt.">
      <Etikett x={360} y={64} anker="middle">
        Wie viel ist gerissen?
      </Etikett>
      {SPALTEN.map((s, i) => (
        <Folge key={s.x} ab={0.4 + i * 1.3} von={0.12}>
          <Muskel x={s.x} art={s.art} />
          <Etikett x={s.x} y={598} anker="middle" farbe={i === 0 ? F.linie : F.kupferHell}>
            {s.titel}
          </Etikett>
          {s.unter.map((zeile, k) => (
            <Unterzeile key={zeile} x={s.x} y={632 + k * 30} anker="middle">
              {zeile}
            </Unterzeile>
          ))}
        </Folge>
      ))}
    </Zeichnung>
  );
}
