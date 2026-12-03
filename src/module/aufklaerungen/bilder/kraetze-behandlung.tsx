import { Etikett, F, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { KOERPER_ARME, KOERPER_BEINE, Koerper } from './polymyalgia-rheumatica';

// Behandlung der Krätze: oben die erste Wahl, Ivermectin-Tabletten nach Körpergewicht, nach zwei
// Wochen wiederholt; unten die Creme (Permethrin) vom Hals bis zu den Zehen, wenn Tabletten nicht
// gehen oder nicht reichen.

const ACHSE = 230;

function Tablette({ x }: { x: number }) {
  return (
    <g transform={`rotate(-24 ${x} ${ACHSE})`}>
      <rect x={x - 46} y={ACHSE - 20} width="92" height="40" rx="20" fill={F.linie} />
      <path d={`M${x} ${ACHSE - 16} L${x - 26} ${ACHSE - 16} A16 16 0 0 0 ${x - 26} ${ACHSE + 16} L${x} ${ACHSE + 16} Z`} fill={F.kupferHell} />
      <path d={`M${x} ${ACHSE - 16} L${x + 26} ${ACHSE - 16} A16 16 0 0 1 ${x + 26} ${ACHSE + 16} L${x} ${ACHSE + 16} Z`} fill={F.petrolHell} />
    </g>
  );
}

export default function KraetzeBehandlung() {
  const creme = F.kupferHell;
  return (
    <Zeichnung titel="Oben: meist Tabletten, die Menge nach dem Körpergewicht, nüchtern mit Wasser, nach zwei Wochen ein zweites Mal. Unten: wenn nötig eine Creme, abends vom Hals bis zu den Zehen, über Nacht einwirken lassen.">
      <Etikett x={60} y={100} farbe={F.kupferHell}>
        Meist: Tabletten
      </Etikett>
      <Unterzeile x={60} y={132}>
        Menge nach Körpergewicht, nüchtern mit Wasser
      </Unterzeile>

      <Tablette x={150} />
      <Pfeil d={`M230 ${ACHSE} L480 ${ACHSE}`} farbe={F.leise} breite={4} />
      <Etikett x={355} y={ACHSE - 22} anker="middle">
        2 Wochen
      </Etikett>
      <Tablette x={570} />
      <Unterzeile x={150} y={ACHSE + 80} anker="middle">
        1. Mal
      </Unterzeile>
      <Unterzeile x={570} y={ACHSE + 80} anker="middle">
        2. Mal
      </Unterzeile>

      <path d="M60 370 L660 370" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={60} y={440}>
        Wenn nötig: Creme
      </Etikett>
      <Unterzeile x={60} y={476}>
        abends vom Hals bis zu den Zehen
      </Unterzeile>
      <Unterzeile x={60} y={506}>
        zwischen Fingern, Zehen, unter Nägel
      </Unterzeile>
      <Unterzeile x={60} y={536}>
        8 bis 12 Stunden über Nacht
      </Unterzeile>
      <Unterzeile x={60} y={566}>
        Hände nach dem Waschen nachcremen
      </Unterzeile>
      <Unterzeile x={60} y={596}>
        nach 2 Wochen wiederholen
      </Unterzeile>

      <g transform="translate(470 400) scale(0.44)">
        <Koerper
          praefix="kraetze-behandlung"
          rumpf={<rect x="140" y="180" width="220" height="300" fill={creme} />}
          oben={
            <g stroke={creme} strokeLinecap="round">
              <line x1="250" y1="176" x2="250" y2="205" strokeWidth="36" strokeLinecap="butt" />
              {KOERPER_ARME.map(([x1, y1, x2, y2]) => (
                <line key={x1} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="52" />
              ))}
              {KOERPER_BEINE.map(([x1, y1, x2, y2]) => (
                <line key={x1} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="60" />
              ))}
            </g>
          }
        />
        <path d="M196 176 L304 176" stroke={F.linie} strokeWidth="8" strokeDasharray="14 10" strokeLinecap="round" />
      </g>
    </Zeichnung>
  );
}
