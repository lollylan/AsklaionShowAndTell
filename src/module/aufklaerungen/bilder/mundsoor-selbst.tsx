import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Spray } from './asthma-sprays';
import { Durchgestrichen, Glas, Prothese, Zahnbuerste } from './infekte-darm-keime-teile';

// Vorbeugen: nach dem Kortisonspray den Mund ausspülen, die Zahnprothese nachts herausnehmen und
// reinigen, nach der Behandlung eine neue Zahnbürste. Unten: milde, weiche Kost.

const SPALTEN = [130, 360, 590];
const Y = 200;

export default function MundsoorSelbst() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Das können Sie selbst tun: nach jedem Kortisonspray den Mund ausspülen, die Zahnprothese nachts herausnehmen und täglich reinigen, nach der Behandlung die Zahnbürste wechseln. Solange der Mund wund ist, mild und weich essen, nichts Scharfes, Saures oder Heißes.">
      {/* Spray, dann Glas */}
      <Spray x={a - 30} y={Y + 4} farbe={F.kupfer} groesse={0.8} />
      <g transform={`translate(${a + 52} ${Y + 10}) scale(0.62)`}>
        <Glas />
      </g>

      {/* Prothese im Glas, Mond */}
      <path d={`M${b - 62} ${Y - 44} L${b + 62} ${Y - 44} L${b + 50} ${Y + 62} L${b - 50} ${Y + 62} Z`} fill={F.petrolDunkel} />
      <path d={`M${b - 58} ${Y - 10} L${b + 58} ${Y - 10} L${b + 50} ${Y + 62} L${b - 50} ${Y + 62} Z`} fill={F.petrolHell} opacity="0.6" />
      <g transform={`translate(${b} ${Y + 22}) scale(0.56)`}>
        <Prothese />
      </g>
      <path d={`M${b - 66} ${Y - 50} L${b + 66} ${Y - 50} L${b + 52} ${Y + 64} L${b - 52} ${Y + 64} Z`} {...KONTUR} />
      <path d={`M${b + 76} ${Y - 96} A26 26 0 1 0 ${b + 100} ${Y - 60} A20 20 0 0 1 ${b + 76} ${Y - 96} Z`} fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />

      {/* Zahnbürste */}
      <g transform={`translate(${c} ${Y + 10}) scale(0.9)`}>
        <Zahnbuerste farbe={F.kupferHell} />
      </g>

      <Etikett x={a} y={Y + 116} anker="middle" farbe={F.kupferHell}>
        Nach dem Spray
      </Etikett>
      <Unterzeile x={a} y={Y + 146} anker="middle">
        Mund ausspülen
      </Unterzeile>
      <Etikett x={b} y={Y + 116} anker="middle">
        Prothese
      </Etikett>
      <Unterzeile x={b} y={Y + 146} anker="middle">
        nachts heraus, reinigen
      </Unterzeile>
      <Etikett x={c} y={Y + 116} anker="middle">
        Zahnbürste
      </Etikett>
      <Unterzeile x={c} y={Y + 146} anker="middle">
        danach eine neue
      </Unterzeile>

      <path d="M60 400 L660 400" stroke={F.leise} strokeWidth="2" strokeDasharray="5 8" />

      <Folge ab={1.2}>
        {/* Schale mit Brei */}
        <path d="M110 500 L290 500 Q284 580 200 584 Q116 580 110 500 Z" {...KONTUR} fill={F.petrol} />
        <path d="M122 500 Q200 470 278 500 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        {/* Chili, durchgestrichen */}
        <path d="M470 560 C500 584 580 570 606 500 C584 536 520 540 488 520 Z" {...KONTUR} fill={F.kupfer} />
        <path d="M606 500 Q612 480 628 478" {...KONTUR} strokeWidth="6" />
        <Durchgestrichen x={546} y={528} r={78} />

        <Etikett x={200} y={634} anker="middle">
          Mild und weich
        </Etikett>
        <Unterzeile x={200} y={664} anker="middle">
          solange der Mund wund ist
        </Unterzeile>
        <Etikett x={546} y={634} anker="middle">
          Nicht scharf
        </Etikett>
        <Unterzeile x={546} y={664} anker="middle">
          nicht sauer, nicht heiß
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
