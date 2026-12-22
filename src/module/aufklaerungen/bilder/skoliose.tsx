import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Rücken von hinten, links mit gerader Wirbelsäule, rechts mit Skoliose: Die Wirbel weichen in
// einem Bogen zur Seite aus, eine Schulter steht höher, das Becken schief. In Bewegung erscheinen
// rechts die Hilfslinien für Schultern und Becken.

const OBEN = 196;
const SCHRITT = 34;
const ANZAHL = 11;

/** Seitliche Auslenkung des Wirbels i bei Skoliose (S-Bogen). */
function versatz(i: number): number {
  const t = i / (ANZAHL - 1);
  return 46 * Math.sin(t * Math.PI * 1.15 - 0.2) * (t < 0.62 ? 1 : 0.9) - 8;
}

function Ruecken({ x, krumm = false }: { x: number; krumm?: boolean }) {
  const kipp = krumm ? 12 : 0; // Schulter rechts höher
  return (
    <g>
      {/* Umriss: Schultern, Flanken, Becken */}
      <path
        d={`M${x - 120} ${OBEN + 6 + kipp} Q${x} ${OBEN - 34} ${x + 120} ${OBEN + 6 - kipp} L${x + (krumm ? 78 : 92)} ${OBEN + 250} L${x + 104} ${OBEN + 390 + kipp / 2} L${x - 104} ${OBEN + 390 - kipp / 2} L${x - (krumm ? 104 : 92)} ${OBEN + 250} Z`}
        fill={F.petrol}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx={x} cy={OBEN - 78} r="44" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {/* Wirbel */}
      {Array.from({ length: ANZAHL }, (_, i) => {
        const dx = krumm ? versatz(i) : 0;
        const w = krumm ? versatz(Math.min(i + 1, ANZAHL - 1)) - versatz(Math.max(i - 1, 0)) : 0;
        const cx = x + dx;
        const cy = OBEN + 24 + i * SCHRITT;
        return (
          <rect
            key={i}
            x={cx - 20}
            y={cy - 12}
            width="40"
            height="24"
            rx="7"
            fill={krumm && Math.abs(dx) > 22 ? F.kupferHell : F.creme}
            stroke={F.linie}
            strokeWidth="3"
            transform={`rotate(${-w * 0.5} ${cx} ${cy})`}
          />
        );
      })}
    </g>
  );
}

export default function Skoliose() {
  const xr = 530;
  return (
    <Zeichnung titel="Zwei Rücken von hinten. Links verläuft die Wirbelsäule gerade. Rechts bei Skoliose weicht sie in einem Bogen zur Seite aus, eine Schulter steht höher und das Becken steht schief.">
      <Etikett x={190} y={56} anker="middle">
        Gerade
      </Etikett>
      <Etikett x={xr} y={56} anker="middle" farbe={F.kupferHell}>
        Skoliose
      </Etikett>
      <Ruecken x={190} />
      <Ruecken x={xr} krumm />

      <Folge ab={1.2} von={0}>
        <path d={`M${xr - 130} ${OBEN + 4 + 13} L${xr + 130} ${OBEN + 4 - 13}`} stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" strokeDasharray="12 8" />
      </Folge>
      <Folge ab={2.2} von={0}>
        <path d={`M${xr - 118} ${OBEN + 404 - 6} L${xr + 118} ${OBEN + 404 + 6}`} stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" strokeDasharray="12 8" />
      </Folge>

      <Unterzeile x={360} y={150} anker="middle">
        Schultern schief
      </Unterzeile>
      <Zeiger von={[372, 158]} nach={[xr - 112, OBEN + 12]} />

      <Unterzeile x={360} y={352} anker="middle" farbe={F.kupferHell}>
        Bogen
      </Unterzeile>
      <Unterzeile x={360} y={380} anker="middle" farbe={F.kupferHell}>
        zur Seite
      </Unterzeile>
      <Zeiger von={[400, 346]} nach={[xr + 14, 338]} />

      <Etikett x={360} y={662} anker="middle">
        zur Seite gebogen und verdreht
      </Etikett>
      <Unterzeile x={360} y={694} anker="middle">
        Skoliose heißt es ab 10 Grad im Röntgenbild
      </Unterzeile>
    </Zeichnung>
  );
}
