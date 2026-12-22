import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Bettwanzen loswerden: Fachfirma holen, Wäsche bei 60 Grad waschen, Empfindliches einfrieren.
// Unten: nicht selbst mit Insektengift sprühen. In Bewegung erscheinen die drei Schritte
// nacheinander.

const SPALTEN = [130, 360, 590];
const MITTE = 290;

function Fachkraft({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 70} ${MITTE + 90} C${x - 70} ${MITTE + 10} ${x - 40} ${MITTE - 10} ${x} ${MITTE - 10} C${x + 40} ${MITTE - 10} ${x + 70} ${MITTE + 10} ${x + 70} ${MITTE + 90} Z`} {...KONTUR} fill={F.petrol} />
      <circle cx={x} cy={MITTE - 54} r="38" {...KONTUR} fill={F.creme} />
      <path d={`M${x - 40} ${MITTE - 62} C${x - 36} ${MITTE - 110} ${x + 36} ${MITTE - 110} ${x + 40} ${MITTE - 62} L${x + 62} ${MITTE - 62} L${x + 62} ${MITTE - 54} L${x - 40} ${MITTE - 54} Z`} {...KONTUR} fill={F.petrolHell} />
      <rect x={x - 22} y={MITTE + 24} width="44" height="30" rx="5" {...KONTUR} fill={F.petrolHell} />
    </g>
  );
}

function Waschmaschine({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 80} y={MITTE - 110} width="160" height="200" rx="14" {...KONTUR} fill={F.petrol} />
      <path d={`M${x - 80} ${MITTE - 70} L${x + 80} ${MITTE - 70}`} {...KONTUR} />
      <circle cx={x + 50} cy={MITTE - 90} r="8" fill={F.kupferHell} />
      <circle cx={x} cy={MITTE + 10} r="56" {...KONTUR} fill={F.tief} />
      <path d={`M${x - 50} ${MITTE + 22} q12 -10 25 0 t25 0 t25 0 t25 0 L${x + 48} ${MITTE + 34} A52 52 0 0 1 ${x - 48} ${MITTE + 34} Z`} fill={F.petrolHell} />
    </g>
  );
}

function Gefrierschrank({ x }: { x: number }) {
  const sy = MITTE + 20;
  return (
    <g>
      <rect x={x - 70} y={MITTE - 110} width="140" height="200" rx="14" {...KONTUR} fill={F.petrolHell} />
      <path d={`M${x - 70} ${MITTE - 50} L${x + 70} ${MITTE - 50} M${x + 48} ${MITTE - 92} L${x + 48} ${MITTE - 68} M${x + 48} ${MITTE - 32} L${x + 48} ${MITTE + 4}`} {...KONTUR} />
      <path
        d={`M${x - 36} ${sy} L${x + 36} ${sy} M${x - 18} ${sy - 31} L${x + 18} ${sy + 31} M${x + 18} ${sy - 31} L${x - 18} ${sy + 31}`}
        stroke={F.creme}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

export default function InsektensticheLoswerden() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Bettwanzen loswerden: eine Fachfirma für Schädlingsbekämpfung holen, Bettwäsche und Kleidung bei 60 Grad waschen, Empfindliches einfrieren. Nicht selbst mit Insektengift sprühen und nicht das Zimmer wechseln.">
      <Etikett x={360} y={90} anker="middle">
        Bettwanzen loswerden
      </Etikett>

      <Folge ab={0.5}>
        <Fachkraft x={a} />
      </Folge>
      <Folge ab={1.5}>
        <Waschmaschine x={b} />
      </Folge>
      <Folge ab={2.5}>
        <Gefrierschrank x={c} />
      </Folge>

      <Etikett x={a} y={440} anker="middle">
        Fachfirma
      </Etikett>
      <Unterzeile x={a} y={470} anker="middle">
        mehrere Termine
      </Unterzeile>
      <Etikett x={b} y={440} anker="middle">
        Waschen
      </Etikett>
      <Unterzeile x={b} y={470} anker="middle">
        bei 60 Grad
      </Unterzeile>
      <Etikett x={c} y={440} anker="middle">
        Einfrieren
      </Etikett>
      <Unterzeile x={c} y={470} anker="middle">
        was nicht heiß darf
      </Unterzeile>

      {/* Spray durchgestrichen */}
      <g>
        <rect x="170" y="578" width="44" height="86" rx="10" {...KONTUR} fill={F.petrol} />
        <rect x="182" y="558" width="20" height="20" rx="4" {...KONTUR} fill={F.petrolHell} />
        <path d="M214 566 l22 -8 M214 572 l24 0 M214 578 l22 8" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <path d="M154 668 L246 554" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
      </g>
      <Etikett x={270} y={612}>
        Nicht selbst sprühen
      </Etikett>
      <Unterzeile x={270} y={644}>
        nicht das Zimmer wechseln
      </Unterzeile>
    </Zeichnung>
  );
}
