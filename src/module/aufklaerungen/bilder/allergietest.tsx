import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Überblick Allergietest: Reaktionen innerhalb von Minuten klären Pricktest und Bluttest,
// Reaktionen nach Tagen der Pflastertest. Bleibt es unklar, folgt ein Provokationstest.

/** Blutröhrchen, Mitte oben bei (x, y). */
export function Roehrchen({ x, y, hoch = 170 }: { x: number; y: number; hoch?: number }) {
  return (
    <g>
      <path
        d={`M${x - 20} ${y + hoch * 0.45} L${x + 20} ${y + hoch * 0.45} L${x + 20} ${y + hoch - 20} A20 20 0 0 1 ${x - 20} ${y + hoch - 20} Z`}
        fill={F.kupfer}
      />
      <path d={`M${x - 20} ${y + 18} L${x - 20} ${y + hoch - 20} A20 20 0 0 0 ${x + 20} ${y + hoch - 20} L${x + 20} ${y + 18}`} {...KONTUR} />
      <rect x={x - 26} y={y} width="52" height="22" rx="6" {...KONTUR} fill={F.petrolHell} />
    </g>
  );
}

function Arm({ x, y }: { x: number; y: number }) {
  const punkte: [number, number, boolean][] = [
    [-16, -55, true],
    [16, -55, false],
    [-16, 0, false],
    [16, 0, true],
    [-16, 55, false],
    [16, 55, false],
  ];
  return (
    <g>
      <rect x={x - 44} y={y - 100} width="88" height="200" rx="34" {...KONTUR} fill={F.creme} />
      {punkte.map(([dx, dy, positiv], i) =>
        positiv ? (
          <g key={i}>
            <circle cx={x + dx} cy={y + dy} r="15" fill={F.kupferHell} />
            <circle cx={x + dx} cy={y + dy} r="7" fill={F.kupfer} />
          </g>
        ) : (
          <circle key={i} cx={x + dx} cy={y + dy} r="5" fill={F.petrol} />
        ),
      )}
    </g>
  );
}

function Pflaster({ x, y }: { x: number; y: number }) {
  const kammern = [];
  for (let reihe = 0; reihe < 5; reihe++) {
    for (let spalte = 0; spalte < 3; spalte++) {
      const positiv = reihe === 1 && spalte === 2;
      kammern.push(
        <circle
          key={`${reihe}-${spalte}`}
          cx={x - 44 + spalte * 44}
          cy={y - 76 + reihe * 38}
          r="13"
          fill={positiv ? F.kupfer : F.petrolHell}
          stroke={F.tief}
          strokeWidth="2"
        />,
      );
    }
  }
  return (
    <g>
      <rect x={x - 80} y={y - 104} width="160" height="208" rx="14" {...KONTUR} fill={F.creme} />
      {kammern}
    </g>
  );
}

export default function Allergietest() {
  return (
    <Zeichnung titel="Welcher Allergietest wofür: Bei Reaktionen innerhalb von Minuten, etwa auf Pollen, Tiere oder Nahrungsmittel, helfen Pricktest und Bluttest. Bei Ausschlag nach Tagen, etwa durch Nickel oder Duftstoffe, hilft der Pflastertest. Bleibt es unklar, folgt ein Provokationstest unter Aufsicht.">
      <Etikett x={190} y={70} anker="middle">
        Reaktion in Minuten
      </Etikett>
      <Unterzeile x={190} y={102} anker="middle">
        Pollen, Tiere, Essen
      </Unterzeile>
      <Arm x={110} y={250} />
      <Roehrchen x={280} y={160} />
      <Etikett x={110} y={400} anker="middle">
        Pricktest
      </Etikett>
      <Etikett x={280} y={400} anker="middle">
        Bluttest
      </Etikett>

      <path d="M372 50 L372 420" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Folge ab={1.4}>
        <Etikett x={545} y={70} anker="middle">
          Reaktion nach Tagen
        </Etikett>
        <Unterzeile x={545} y={102} anker="middle">
          Nickel, Duftstoffe, Salben
        </Unterzeile>
        <Pflaster x={545} y={250} />
        <Etikett x={545} y={400} anker="middle">
          Pflastertest
        </Etikett>
      </Folge>

      <path d="M60 470 L660 470" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Folge ab={2.8}>
        <g fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round">
          <rect x="90" y="620" width="44" height="40" />
          <rect x="144" y="590" width="44" height="70" />
          <rect x="198" y="555" width="44" height="105" />
          <rect x="252" y="515" width="44" height="145" fill={F.kupfer} />
        </g>
        <Etikett x={330} y={585}>
          Provokationstest
        </Etikett>
        <Unterzeile x={330} y={617}>
          wenn es unklar bleibt
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
