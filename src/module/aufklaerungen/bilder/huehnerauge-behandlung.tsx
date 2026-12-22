import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Behandlung in drei Schritten: entlasten (Polsterring um die Stelle), aufweichen (warmes Fußbad),
// vorsichtig abtragen (Bimsstein). Unten: nie mit Messer, Hobel oder Klinge.
// In Bewegung erscheinen die Schritte nacheinander.

const SPALTEN = [130, 360, 590];
const MITTE = 250;

function Ring({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy={MITTE} r="74" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <circle cx={x} cy={MITTE} r="34" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <circle cx={x} cy={MITTE} r="14" fill={F.kupfer} />
    </g>
  );
}

function Fussbad({ x }: { x: number }) {
  return (
    <g>
      {/* Unterschenkel und Fuß */}
      <path d={`M${x - 34} ${MITTE - 90} L${x - 34} ${MITTE + 24} C${x - 34} ${MITTE + 50} ${x - 10} ${MITTE + 52} ${x + 10} ${MITTE + 52} L${x + 50} ${MITTE + 52} C${x + 70} ${MITTE + 52} ${x + 66} ${MITTE + 26} ${x + 44} ${MITTE + 22} L${x + 10} ${MITTE + 12} L${x + 10} ${MITTE - 90}`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Wanne mit Wasser */}
      <path d={`M${x - 90} ${MITTE - 4} L${x + 90} ${MITTE - 4} L${x + 76} ${MITTE + 76} L${x - 76} ${MITTE + 76} Z`} fill={F.petrol} fillOpacity="0.72" stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${x - 84} ${MITTE + 14} q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0`} fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Bimsstein({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 72} y={MITTE - 36} width="144" height="72" rx="30" fill={F.leise} stroke={F.linie} strokeWidth="4" transform={`rotate(-16 ${x} ${MITTE})`} />
      <g fill={F.petrolDunkel} transform={`rotate(-16 ${x} ${MITTE})`}>
        {[
          [-40, -10], [-14, 8], [10, -14], [36, 6], [-28, 16], [22, 18], [50, -12], [-52, 4],
        ].map(([dx, dy]) => (
          <circle key={`${dx}-${dy}`} cx={x + dx} cy={MITTE + dy} r="5" />
        ))}
      </g>
      <path d={`M${x - 66} ${MITTE + 64} L${x + 66} ${MITTE + 64}`} stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" strokeDasharray="2 14" />
    </g>
  );
}

export default function HuehneraugeBehandlung() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Behandlung des Hühnerauges in drei Schritten: mit weiten Schuhen und einem Polsterring den Druck wegnehmen, die Hornhaut im warmen Fußbad aufweichen und vorsichtig mit einem Bimsstein abtragen. Niemals mit Messer, Hornhauthobel oder Rasierklinge schneiden.">
      <Etikett x={360} y={76} anker="middle" farbe={F.kupferHell}>
        Zuerst muss der Druck weg
      </Etikett>
      <Unterzeile x={360} y={108} anker="middle">
        dann bildet es sich meist von selbst zurück
      </Unterzeile>

      <Folge ab={0.4}>
        <Ring x={a} />
        <Etikett x={a} y={390} anker="middle">
          Entlasten
        </Etikett>
        <Unterzeile x={a} y={420} anker="middle">
          Polsterring,
        </Unterzeile>
        <Unterzeile x={a} y={446} anker="middle">
          weite Schuhe
        </Unterzeile>
      </Folge>
      <Folge ab={1.3}>
        <Fussbad x={b} />
        <Etikett x={b} y={390} anker="middle">
          Aufweichen
        </Etikett>
        <Unterzeile x={b} y={420} anker="middle">
          warmes Fußbad
        </Unterzeile>
      </Folge>
      <Folge ab={2.2}>
        <Bimsstein x={c} />
        <Etikett x={c} y={390} anker="middle">
          Abtragen
        </Etikett>
        <Unterzeile x={c} y={420} anker="middle">
          vorsichtig, mit
        </Unterzeile>
        <Unterzeile x={c} y={446} anker="middle">
          dem Bimsstein
        </Unterzeile>
      </Folge>

      <path d="M50 500 L670 500" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* Klinge, durchgestrichen */}
      <g>
        <rect x="70" y="566" width="110" height="56" rx="8" {...KONTUR} fill={F.petrol} />
        <rect x="92" y="588" width="66" height="12" rx="6" fill={F.tief} />
        <path d="M62 640 L188 548" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
      </g>
      <Etikett x={216} y={584} farbe={F.kupferHell}>
        Nie mit Messer, Hobel oder Klinge
      </Etikett>
      <Unterzeile x={216} y={616}>
        bei Diabetes gar nichts selbst behandeln
      </Unterzeile>
    </Zeichnung>
  );
}
