import { Etikett, F, Folge, KONTUR, Zeichnung } from './bausteine';
import { Spray } from './asthma-sprays';
import { Blister } from './ced-teile';
import { Tropfen } from './haut-infekte-teile';
import { Durchgestrichen, Prothese } from './infekte-darm-keime-teile';

// Sechs Auslöser in Kacheln: Kortisonspray, Antibiotika, Zahnprothese, trockener Mund,
// Diabetes, geschwächte Abwehr.

const SPALTEN = [125, 350, 575];
const OBEN = 190;
const UNTEN = 470;

export default function MundsoorUrsachen() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Was Mundsoor begünstigt: Kortisonspray zum Inhalieren, Antibiotika, eine Zahnprothese, ein trockener Mund, Diabetes und eine geschwächte Abwehr.">
      <Etikett x={360} y={62} anker="middle">
        Das macht es dem Pilz leicht
      </Etikett>

      <Spray x={a + 14} y={OBEN + 6} farbe={F.kupfer} groesse={1.05} />
      <g transform={`translate(${b} ${OBEN}) scale(0.82)`}>
        <Blister />
      </g>
      <g transform={`translate(${c} ${OBEN + 6}) scale(0.95)`}>
        <Prothese />
      </g>
      <Etikett x={a} y={OBEN + 112} anker="middle" farbe={F.kupferHell}>
        Kortisonspray
      </Etikett>
      <Etikett x={b} y={OBEN + 112} anker="middle">
        Antibiotika
      </Etikett>
      <Etikett x={c} y={OBEN + 112} anker="middle">
        Zahnprothese
      </Etikett>

      <Folge ab={1.2}>
        {/* Trockener Mund */}
        <Tropfen x={a} y={UNTEN + 20} r={34} />
        <Durchgestrichen x={a} y={UNTEN} r={62} />
        {/* Diabetes: Zuckerwürfel */}
        <rect x={b - 50} y={UNTEN - 4} width="50" height="50" rx="8" {...KONTUR} fill={F.creme} />
        <rect x={b + 4} y={UNTEN - 4} width="50" height="50" rx="8" {...KONTUR} fill={F.creme} />
        <rect x={b - 23} y={UNTEN - 58} width="50" height="50" rx="8" {...KONTUR} fill={F.creme} />
        {/* Abwehr: Schild mit Riss */}
        <path d={`M${c} ${UNTEN - 62} L${c + 54} ${UNTEN - 42} L${c + 54} ${UNTEN + 2} C${c + 54} ${UNTEN + 36} ${c + 28} ${UNTEN + 52} ${c} ${UNTEN + 62} C${c - 28} ${UNTEN + 52} ${c - 54} ${UNTEN + 36} ${c - 54} ${UNTEN + 2} L${c - 54} ${UNTEN - 42} Z`} {...KONTUR} fill={F.petrol} />
        <path d={`M${c + 6} ${UNTEN - 60} L${c - 12} ${UNTEN - 18} L${c + 10} ${UNTEN - 4} L${c - 6} ${UNTEN + 58}`} fill="none" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

        <Etikett x={a} y={UNTEN + 112} anker="middle">
          Trockener Mund
        </Etikett>
        <Etikett x={b} y={UNTEN + 112} anker="middle">
          Diabetes
        </Etikett>
        <Etikett x={c} y={UNTEN + 112} anker="middle">
          Abwehrschwäche
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
