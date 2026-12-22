import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Entfernen eines auffälligen Muttermals: ganz herausschneiden (spindelförmiger Schnitt), dann
// immer unter das Mikroskop. Unten: nicht lasern, verätzen oder selbst entfernen.
// In Bewegung erscheint erst die Schnittlinie, dann der Weg ins Labor.

const MX = 190;
const MY = 260;

function Mikroskop({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 70} y={y + 96} width="140" height="18" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d={`M${x + 40} ${y + 96} C${x + 84} ${y + 40} ${x + 70} ${y - 50} ${x + 10} ${y - 70}`} {...KONTUR} strokeWidth="12" stroke={F.petrolHell} />
      <path d={`M${x + 40} ${y + 96} C${x + 84} ${y + 40} ${x + 70} ${y - 50} ${x + 10} ${y - 70}`} {...KONTUR} strokeWidth="3" />
      <g transform={`rotate(-20 ${x - 14} ${y - 20})`}>
        <rect x={x - 32} y={y - 96} width="36" height="110" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <rect x={x - 26} y={y + 14} width="24" height="22" rx="4" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      </g>
      <rect x={x - 62} y={y + 56} width="94" height="12" rx="4" fill={F.linie} />
      <circle cx={x - 12} cy={y + 52} r="7" fill={F.kupfer} />
    </g>
  );
}

function Verbot({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="30" fill="none" stroke={F.kupfer} strokeWidth="7" />
      <path d={`M${x - 21} ${y - 21} L${x + 21} ${y + 21}`} stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

export default function MuttermaleEntfernen() {
  return (
    <Zeichnung titel="Ein auffälliges Muttermal wird mit einem spindelförmigen Schnitt ganz herausgeschnitten und danach immer unter dem Mikroskop untersucht. Darunter der Hinweis: nicht lasern, nicht verätzen, nicht selbst entfernen, weil sonst niemand mehr prüfen kann, was es war.">
      {/* Hautfläche mit Muttermal und Schnittlinie */}
      <rect x="50" y="150" width="280" height="220" rx="22" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path
        d={`M${MX - 34} ${MY - 6} C${MX - 30} ${MY - 34} ${MX + 6} ${MY - 40} ${MX + 26} ${MY - 22} C${MX + 46} ${MY - 6} ${MX + 34} ${MY + 30} ${MX + 6} ${MY + 32} C${MX - 20} ${MY + 36} ${MX - 38} ${MY + 18} ${MX - 34} ${MY - 6} Z`}
        fill={F.kupfer}
        stroke={F.linie}
        strokeWidth="2"
      />
      <circle cx={MX + 12} cy={MY + 8} r="8" fill={F.kupferHell} />
      <circle cx={MX - 12} cy={MY - 10} r="6" fill={F.tief} />
      <Folge ab={0.6} von={0}>
        <path
          transform={`rotate(-28 ${MX} ${MY})`}
          d={`M${MX - 118} ${MY} Q${MX} ${MY - 84} ${MX + 118} ${MY} Q${MX} ${MY + 84} ${MX - 118} ${MY} Z`}
          fill="none"
          stroke={F.creme}
          strokeWidth="4"
          strokeDasharray="10 9"
          strokeLinejoin="round"
        />
      </Folge>

      <Etikett x={50} y={84}>
        Ganz herausschneiden
      </Etikett>
      <Unterzeile x={50} y={116}>
        in örtlicher Betäubung
      </Unterzeile>

      <Folge ab={1.6} von={0.1}>
        <Pfeil d="M352 260 L452 260" farbe={F.leise} breite={5} />
        <Mikroskop x={570} y={250} />
        <Etikett x={670} y={84} anker="end" farbe={F.kupferHell}>
          Immer ins Labor
        </Etikett>
        <Unterzeile x={670} y={116} anker="end">
          unter dem Mikroskop geprüft
        </Unterzeile>
      </Folge>

      <path d="M50 450 L670 450" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Verbot x={92} y={560} />
      <Etikett x={150} y={536} farbe={F.kupferHell}>
        Nicht lasern, nicht verätzen,
      </Etikett>
      <Etikett x={150} y={570} farbe={F.kupferHell}>
        nicht selbst entfernen
      </Etikett>
      <Unterzeile x={150} y={606}>
        sonst kann niemand mehr prüfen, was es war
      </Unterzeile>
    </Zeichnung>
  );
}
