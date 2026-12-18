import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Schuessel } from './haut-infekte-teile';

const STUFEN: { x: number; oben: number; ab: number; titel: string; zeile: string }[] = [
  { x: 40, oben: 480, ab: 0.4, titel: 'Fußbad', zeile: 'und Watte' },
  { x: 255, oben: 370, ab: 1.4, titel: 'Nagelspange', zeile: 'vom Podologen' },
  { x: 470, oben: 260, ab: 2.4, titel: 'kleine OP', zeile: 'Nagelrand weg' },
];

/** Kleiner Nagel von oben, Mitte bei (0, 0). */
function MiniNagel() {
  return (
    <g>
      <path d="M-56 60 L-56 -40 Q-56 -64 -32 -64 L32 -64 Q56 -64 56 -40 L56 60" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <rect x="-40" y="-50" width="80" height="96" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Stufenplan beim eingewachsenen Zehennagel: Fußbad und Watte, Nagelspange, kleine Operation. */
export default function EingewachsenerZehennagelBehandlung() {
  return (
    <Zeichnung
      spiegelbar
      titel="Drei Stufen, die nacheinander höher werden: erst Fußbad und ein Wattebausch unter der Nagelecke; dann eine Nagelspange vom Podologen, die den Nagel aufrichtet; zuletzt eine kleine Operation, bei der nur ein schmaler Streifen am Nagelrand samt Wurzel entfernt wird"
    >
      {STUFEN.map((s) => (
        <Folge key={s.titel} ab={s.ab}>
          <rect x={s.x} y={s.oben} width="210" height={690 - s.oben} rx="14" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
          <Etikett x={s.x + 105} y={s.oben + 50} anker="middle">
            {s.titel}
          </Etikett>
          <Unterzeile x={s.x + 105} y={s.oben + 84} anker="middle">
            {s.zeile}
          </Unterzeile>
        </Folge>
      ))}

      <Folge ab={0.4}>
        <g transform="translate(145 370) scale(1.25)">
          <Schuessel />
        </g>
      </Folge>

      <Folge ab={1.4}>
        <g transform="translate(360 256) scale(1.2)">
          <MiniNagel />
          <path d="M-50 -6 L-44 -16 Q0 -34 44 -16 L50 -6" fill="none" stroke={F.creme} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Folge>

      <Folge ab={2.4}>
        <g transform="translate(575 146) scale(1.2)">
          <MiniNagel />
          <path d="M26 -50 L28 -50 Q40 -50 40 -38 L40 34 Q40 46 28 46 L26 46 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="2.5" />
          <path d="M26 -54 L26 50" stroke={F.creme} strokeWidth="3" strokeDasharray="7 6" />
        </g>
      </Folge>
    </Zeichnung>
  );
}
