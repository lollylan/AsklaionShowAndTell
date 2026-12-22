import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Oben der Fuß von der Seite auf einer Einlage mit Pelotte (Polster hinter dem Fußballen),
// unten die Reihenfolge der Behandlung.

const STUFEN: { nr: string; text: string; zusatz: string }[] = [
  { nr: '1', text: 'weite, flache Schuhe', zusatz: 'und Einlagen mit Pelotte' },
  { nr: '2', text: 'Spritze an den Nerv', zusatz: 'wenn das nicht reicht' },
  { nr: '3', text: 'Operation', zusatz: 'erst nach Monaten' },
];

export default function MortonNeuromBehandlung() {
  return (
    <Zeichnung titel="Oben ein Fuß von der Seite auf einer Einlage. Hinter dem Fußballen sitzt ein kleines Polster, die Pelotte: Sie spreizt die Knochen etwas und nimmt Druck vom Nerv. Unten die Reihenfolge: erstens weite, flache Schuhe und Einlagen, zweitens eine Spritze an den Nerv, drittens erst nach Monaten eine Operation">
      {/* Fuß von der Seite, Zehen rechts */}
      <path
        d="M150 40 L150 210 Q128 262 150 282 Q250 300 340 262 Q388 286 430 284 L500 290 Q528 290 528 272 Q522 254 470 246 L372 216 Q282 186 262 40 Z"
        fill={F.petrolHell}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Einlage mit Pelotte */}
      <path d="M130 304 H540" stroke={F.leise} strokeWidth="14" strokeLinecap="round" />
      <path d="M318 298 Q368 258 410 298 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      <circle className="morton-neurom-schmerz" cx="446" cy="272" r="12" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <Folge ab={0.8}>
        <Etikett x={330} y={90} farbe={F.kupferHell}>
          Pelotte
        </Etikett>
        <Unterzeile x={330} y={124}>
          Polster hinter dem Fußballen
        </Unterzeile>
        <Zeiger von={[340, 138]} nach={[364, 280]} />
        <Unterzeile x={590} y={200} anker="middle">
          Nerv entlastet
        </Unterzeile>
        <Zeiger von={[560, 208]} nach={[452, 264]} />
      </Folge>

      {STUFEN.map((s, i) => {
        const y = 420 + i * 104;
        return (
          <Folge key={s.nr} ab={1.6 + i * 0.8}>
            <circle cx="96" cy={y} r="30" fill={i === 0 ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="3" />
            <text x="96" y={y + 10} textAnchor="middle" fontSize="28" fontWeight="700" fill={F.linie}>
              {s.nr}
            </text>
            <Etikett x={150} y={y - 4}>
              {s.text}
            </Etikett>
            <Unterzeile x={150} y={y + 28}>
              {s.zusatz}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
