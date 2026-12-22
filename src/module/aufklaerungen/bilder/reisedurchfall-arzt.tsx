import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Wann Reisedurchfall ärztlich angesehen werden muss: hohes Fieber, Blut im Stuhl, keine
// Besserung nach zwei bis drei Tagen, Austrocknung. Unten hervorgehoben: Fieber nach einer Reise
// in ein Malariagebiet noch am selben Tag abklären. In Bewegung erscheinen die Zeilen nacheinander.

const REIHEN = [120, 240, 360, 480];
const ICON = 110;
const TEXT = 200;

export default function ReisedurchfallArzt() {
  const [a, b, c, d] = REIHEN;
  return (
    <Zeichnung titel="Vier Gründe, mit Reisedurchfall zum Arzt zu gehen: hohes Fieber, Blut oder Schleim im Stuhl, keine Besserung nach zwei bis drei Tagen und Zeichen der Austrocknung. Fieber nach einer Reise in ein Malariagebiet muss am selben Tag abgeklärt werden.">
      {/* Fieberthermometer */}
      <Folge ab={0.3}>
        <rect x={ICON - 9} y={a - 46} width="18" height="64" rx="9" {...KONTUR} fill={F.creme} />
        <rect x={ICON - 3} y={a - 26} width="6" height="46" fill={F.kupfer} />
        <circle cx={ICON} cy={a + 28} r="18" {...KONTUR} fill={F.kupfer} />
        <Etikett x={TEXT} y={a}>
          Hohes Fieber
        </Etikett>
        <Unterzeile x={TEXT} y={a + 30}>
          starke Bauchschmerzen
        </Unterzeile>
      </Folge>

      {/* Tropfen */}
      <Folge ab={1.3}>
        <path d={`M${ICON} ${b - 44} C${ICON - 44} ${b + 6} ${ICON - 30} ${b + 40} ${ICON} ${b + 40} C${ICON + 30} ${b + 40} ${ICON + 44} ${b + 6} ${ICON} ${b - 44} Z`} {...KONTUR} fill={F.kupfer} />
        <Etikett x={TEXT} y={b}>
          Blut oder Schleim im Stuhl
        </Etikett>
      </Folge>

      {/* Kalender */}
      <Folge ab={2.3}>
        <rect x={ICON - 38} y={c - 36} width="76" height="72" rx="10" {...KONTUR} fill={F.creme} />
        <path d={`M${ICON - 38} ${c - 14} L${ICON + 38} ${c - 14} L${ICON + 38} ${c - 26} Q${ICON + 38} ${c - 36} ${ICON + 28} ${c - 36} L${ICON - 28} ${c - 36} Q${ICON - 38} ${c - 36} ${ICON - 38} ${c - 26} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {[-20, 0, 20].map((dx) => (
          <circle key={dx} cx={ICON + dx} cy={c + 12} r="7" fill={F.kupfer} />
        ))}
        <Etikett x={TEXT} y={c}>
          Nach 2 bis 3 Tagen
        </Etikett>
        <Unterzeile x={TEXT} y={c + 30}>
          nicht besser
        </Unterzeile>
      </Folge>

      {/* leeres Glas */}
      <Folge ab={3.3}>
        <path d={`M${ICON - 32} ${d - 40} L${ICON + 32} ${d - 40} L${ICON + 24} ${d + 40} L${ICON - 24} ${d + 40} Z`} {...KONTUR} fill={F.tief} />
        <path d={`M${ICON - 25.5} ${d + 26} L${ICON + 25.5} ${d + 26} L${ICON + 24} ${d + 40} L${ICON - 24} ${d + 40} Z`} fill={F.petrolHell} />
        <path d={`M${ICON - 32} ${d - 40} L${ICON + 32} ${d - 40} L${ICON + 24} ${d + 40} L${ICON - 24} ${d + 40} Z`} {...KONTUR} />
        <Etikett x={TEXT} y={d}>
          Ausgetrocknet
        </Etikett>
        <Unterzeile x={TEXT} y={d + 30}>
          Kinder und Ältere: früher gehen
        </Unterzeile>
      </Folge>

      <Folge ab={4.6}>
        <rect x="50" y="572" width="620" height="108" rx="18" fill={F.tief} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={618} anker="middle" farbe={F.kupferHell}>
          Fieber nach Malariagebiet
        </Etikett>
        <Unterzeile x={360} y={652} anker="middle" farbe={F.linie}>
          am selben Tag zum Arzt
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
