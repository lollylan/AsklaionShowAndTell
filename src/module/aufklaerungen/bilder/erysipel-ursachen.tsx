import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hautschnitt, Kette } from './haut-infekte-teile';

const RISIKEN: [number, string, string, string][] = [
  [130, 'Fußpilz', 'Risse an', 'den Zehen'],
  [360, 'Wunden', 'Kratzer,', 'Stiche'],
  [590, 'dicke Beine', 'Lymphödem,', 'Venenschwäche'],
];

/** Hautschnitt: Bakterien dringen durch einen Riss ein und breiten sich in der Lederhaut aus; darunter Risiken. */
export default function ErysipelUrsachen() {
  return (
    <Zeichnung titel="Schnitt durch die Haut. Links ist die Oberhaut eingerissen, Bakterien dringen dort ein und breiten sich nach rechts in der Haut aus, die sich rötet. Darunter drei Risiken: Fußpilz mit Rissen zwischen den Zehen, kleine Wunden, dicke Beine bei Lymphödem oder Venenschwäche">
      <Hautschnitt x={40} y={150} b={640} h={260} />
      {/* Riss in der Oberhaut */}
      <path d="M150 148 L160 162 L148 172 L158 186" fill="none" stroke={F.tief} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      {/* Entzündung breitet sich aus */}
      <Folge ab={1.4} von={0}>
        <path d="M150 172 C230 180 330 170 450 176 C540 180 600 186 680 190 L680 300 C560 316 420 300 300 312 C230 316 180 304 150 290 Z" fill={F.kupfer} opacity="0.85" />
      </Folge>
      {/* Bakterien */}
      <Kette x={92} y={130} n={4} farbe={F.creme} />
      <Folge ab={0.6}>
        <Kette x={158} y={214} farbe={F.creme} />
        <Kette x={170} y={256} n={2} farbe={F.creme} />
      </Folge>
      <Folge ab={1.4}>
        <Kette x={300} y={230} farbe={F.creme} />
        <Kette x={380} y={268} n={4} farbe={F.creme} />
      </Folge>
      <Folge ab={2.2}>
        <Kette x={500} y={220} farbe={F.creme} />
        <Kette x={600} y={262} farbe={F.creme} />
      </Folge>

      <Etikett x={40} y={70}>
        Riss in der Haut
      </Etikett>
      <Unterzeile x={40} y={100}>
        Bakterien dringen ein
      </Unterzeile>
      <Zeiger von={[290, 92]} nach={[164, 158]} />
      <Folge ab={2.2}>
        <Etikett x={680} y={70} anker="end" farbe={F.kupferHell}>
          Entzündung breitet sich aus
        </Etikett>
        <Zeiger von={[600, 82]} nach={[560, 200]} />
      </Folge>

      <Folge ab={3.0}>
        <Etikett x={360} y={480} anker="middle">
          Das erhöht das Risiko
        </Etikett>
        {RISIKEN.map(([x, titel, zeile1, zeile2]) => (
          <g key={titel}>
            <rect x={x - 106} y={510} width="212" height="150" rx="20" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
            <Etikett x={x} y={570} anker="middle">
              {titel}
            </Etikett>
            <Unterzeile x={x} y={606} anker="middle">
              {zeile1}
            </Unterzeile>
            <Unterzeile x={x} y={634} anker="middle">
              {zeile2}
            </Unterzeile>
          </g>
        ))}
      </Folge>
    </Zeichnung>
  );
}
