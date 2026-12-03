import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Wäsche und Wohnung: waschen bei 50–60 Grad, Nichtwaschbares drei Tage im Plastiksack,
// Polster absaugen; unten: Sprays sind nicht nötig.

const SPALTEN = [130, 360, 590];
const MITTE = 290;

function Waschmaschine({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 80} y={MITTE - 110} width="160" height="200" rx="14" {...KONTUR} fill={F.petrol} />
      <path d={`M${x - 80} ${MITTE - 70} L${x + 80} ${MITTE - 70}`} {...KONTUR} />
      <circle cx={x + 50} cy={MITTE - 90} r="8" fill={F.kupferHell} />
      <rect x={x - 64} y={MITTE - 100} width="62" height="20" rx="4" fill={F.tief} />
      <circle cx={x} cy={MITTE + 10} r="56" {...KONTUR} fill={F.tief} />
      <path d={`M${x - 50} ${MITTE + 22} q12 -10 25 0 t25 0 t25 0 t25 0 L${x + 48} ${MITTE + 34} A52 52 0 0 1 ${x - 48} ${MITTE + 34} Z`} fill={F.petrolHell} />
    </g>
  );
}

function Sack({ x }: { x: number }) {
  return (
    <g>
      <path
        d={`M${x - 20} ${MITTE - 90} C${x - 90} ${MITTE - 40} ${x - 92} ${MITTE + 80} ${x - 70} ${MITTE + 90} L${x + 70} ${MITTE + 90} C${x + 92} ${MITTE + 80} ${x + 90} ${MITTE - 40} ${x + 20} ${MITTE - 90} Z`}
        {...KONTUR}
        fill={F.petrolHell}
        fillOpacity="0.55"
      />
      <path d={`M${x - 26} ${MITTE - 112} L${x + 26} ${MITTE - 112} L${x + 14} ${MITTE - 88} L${x - 14} ${MITTE - 88} Z`} {...KONTUR} fill={F.petrol} />
      <rect x={x - 24} y={MITTE - 96} width="48" height="12" rx="4" fill={F.kupfer} />
      {/* Schuh im Sack */}
      <path d={`M${x - 52} ${MITTE + 60} L${x - 52} ${MITTE + 10} L${x - 14} ${MITTE + 10} C${x - 8} ${MITTE + 34} ${x + 30} ${MITTE + 30} ${x + 48} ${MITTE + 46} L${x + 48} ${MITTE + 60} Z`} {...KONTUR} fill={F.petrol} />
    </g>
  );
}

function Sauger({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 90} ${MITTE + 90} L${x + 90} ${MITTE + 90}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={x + 30} cy={MITTE + 44} rx="52" ry="40" {...KONTUR} fill={F.petrol} />
      <circle cx={x + 10} cy={MITTE + 80} r="10" {...KONTUR} fill={F.tief} />
      <circle cx={x + 58} cy={MITTE + 80} r="10" {...KONTUR} fill={F.tief} />
      <path d={`M${x - 20} ${MITTE + 34} C${x - 70} ${MITTE + 20} ${x - 60} ${MITTE - 80} ${x - 40} ${MITTE - 90}`} {...KONTUR} strokeWidth="9" />
      <path d={`M${x - 40} ${MITTE - 90} L${x - 70} ${MITTE + 72}`} {...KONTUR} strokeWidth="6" />
      <rect x={x - 100} y={MITTE + 70} width="60" height="16" rx="5" {...KONTUR} fill={F.petrolHell} />
    </g>
  );
}

export default function KraetzeWaesche() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Wäsche und Wohnung: Kleidung, Bettwäsche und Handtücher bei 50 bis 60 Grad waschen, was sich nicht waschen lässt drei Tage verschlossen in einen Plastiksack, Polster und Teppiche absaugen. Sprays für die Wohnung sind nicht nötig.">
      <Etikett x={360} y={80} anker="middle">
        Nach jeder Behandlung
      </Etikett>
      <Unterzeile x={360} y={112} anker="middle">
        frische Kleidung, frisch bezogenes Bett
      </Unterzeile>

      <Waschmaschine x={a} />
      <Sack x={b} />
      <Sauger x={c} />

      <Etikett x={a} y={440} anker="middle">
        Waschen
      </Etikett>
      <Unterzeile x={a} y={470} anker="middle">
        50 bis 60 Grad
      </Unterzeile>
      <Unterzeile x={a} y={496} anker="middle">
        die letzten 3 Tage
      </Unterzeile>
      <Etikett x={b} y={440} anker="middle">
        Plastiksack
      </Etikett>
      <Unterzeile x={b} y={470} anker="middle">
        3 Tage verschlossen
      </Unterzeile>
      <Unterzeile x={b} y={496} anker="middle">
        Schuhe, Kissen …
      </Unterzeile>
      <Etikett x={c} y={440} anker="middle">
        Absaugen
      </Etikett>
      <Unterzeile x={c} y={470} anker="middle">
        Polster und Teppiche
      </Unterzeile>

      {/* Spray durchgestrichen */}
      <g>
        <rect x="200" y="590" width="44" height="86" rx="10" {...KONTUR} fill={F.petrol} />
        <rect x="212" y="570" width="20" height="20" rx="4" {...KONTUR} fill={F.petrolHell} />
        <path d="M244 578 l22 -8 M244 584 l24 0 M244 590 l22 8" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <path d="M184 680 L276 566" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
      </g>
      <Etikett x={300} y={630}>
        Sprays nicht nötig
      </Etikett>
      <Unterzeile x={300} y={660}>
        Haustiere nicht behandeln
      </Unterzeile>
    </Zeichnung>
  );
}
