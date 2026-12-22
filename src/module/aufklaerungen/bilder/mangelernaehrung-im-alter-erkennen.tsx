import { Etikett, F, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Drei Zeichen, auf die man achten kann: das Gewicht sinkt (Kurve fällt, in Bewegung zeichnet
// sie sich), Gürtel und Kleidung werden zu weit, der Teller bleibt halb voll.

const SPALTEN = [130, 360, 590];
const MITTE = 300;

function Gewichtskurve({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 80} ${MITTE - 100} L${x - 80} ${MITTE + 80} L${x + 86} ${MITTE + 80}`} {...KONTUR} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${x - 80 + i * 36} ${MITTE + 80} l0 10`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      ))}
      <Wachsen d={`M${x - 70} ${MITTE - 70} C${x - 30} ${MITTE - 66} ${x - 10} ${MITTE - 40} ${x + 14} ${MITTE} S${x + 60} ${MITTE + 50} ${x + 76} ${MITTE + 56}`} farbe={F.kupfer} breite={7} dauer={3} />
      <circle cx={x - 70} cy={MITTE - 70} r="8" fill={F.linie} />
      <circle cx={x + 76} cy={MITTE + 56} r="8" fill={F.kupferHell} />
    </g>
  );
}

function Guertel({ x }: { x: number }) {
  return (
    <g>
      {/* Hosenbund, zu weit */}
      <path d={`M${x - 86} ${MITTE - 50} L${x + 86} ${MITTE - 50} L${x + 74} ${MITTE + 80} L${x + 10} ${MITTE + 80} L${x} ${MITTE + 10} L${x - 10} ${MITTE + 80} L${x - 74} ${MITTE + 80} Z`} {...KONTUR} fill={F.petrol} />
      <rect x={x - 92} y={MITTE - 70} width="184" height="26" rx="6" {...KONTUR} fill={F.petrolHell} />
      <rect x={x - 16} y={MITTE - 76} width="32" height="38" rx="6" {...KONTUR} fill={F.tief} />
      {/* Bauch ist schmaler als der Bund */}
      <path d={`M${x - 52} ${MITTE - 120} C${x - 44} ${MITTE - 96} ${x - 46} ${MITTE - 84} ${x - 50} ${MITTE - 72}`} {...KONTUR} stroke={F.leise} />
      <path d={`M${x + 52} ${MITTE - 120} C${x + 44} ${MITTE - 96} ${x + 46} ${MITTE - 84} ${x + 50} ${MITTE - 72}`} {...KONTUR} stroke={F.leise} />
      <path d={`M${x - 88} ${MITTE - 94} L${x - 58} ${MITTE - 94}`} stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" markerStart="url(#pfeilspitze)" markerEnd="url(#pfeilspitze)" />
      <path d={`M${x + 58} ${MITTE - 94} L${x + 88} ${MITTE - 94}`} stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" markerStart="url(#pfeilspitze)" markerEnd="url(#pfeilspitze)" />
    </g>
  );
}

function Teller({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy={MITTE} r="84" {...KONTUR} fill={F.creme} />
      <circle cx={x} cy={MITTE} r="58" fill="none" stroke={F.leise} strokeWidth="3" />
      {/* Die Hälfte liegt noch da */}
      <path d={`M${x - 6} ${MITTE - 50} A50 50 0 0 1 ${x - 6} ${MITTE + 50} Z`} fill={F.kupferHell} />
      <path d={`M${x + 8} ${MITTE - 30} q22 6 26 30 q-4 22 -26 28 Z`} fill={F.petrolHell} />
      <path d={`M${x - 122} ${MITTE - 70} l0 140 M${x - 132} ${MITTE - 70} l0 40 q10 14 20 0 l0 -40`} {...KONTUR} stroke={F.leise} />
    </g>
  );
}

export default function MangelernaehrungImAlterErkennen() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Darauf achten: Das Gewicht sinkt von Monat zu Monat, Gürtel und Kleidung werden zu weit, der Teller bleibt halb voll. Wer ungewollt abnimmt, sollte Bescheid geben.">
      <Etikett x={360} y={80} anker="middle">
        Darauf achten
      </Etikett>
      <Unterzeile x={360} y={112} anker="middle">
        einmal im Monat wiegen und aufschreiben
      </Unterzeile>

      <Gewichtskurve x={a} />
      <Guertel x={b} />
      <Teller x={c + 16} />

      <Etikett x={a} y={450} anker="middle">
        Gewicht sinkt
      </Etikett>
      <Unterzeile x={a} y={480} anker="middle">
        Monat für Monat
      </Unterzeile>
      <Etikett x={b} y={450} anker="middle">
        Kleidung weit
      </Etikett>
      <Unterzeile x={b} y={480} anker="middle">
        Gürtel, Ring
      </Unterzeile>
      <Etikett x={c} y={450} anker="middle">
        Teller halb voll
      </Etikett>
      <Unterzeile x={c} y={480} anker="middle">
        Reste bleiben
      </Unterzeile>

      <Etikett x={360} y={610} anker="middle" farbe={F.kupferHell}>
        Ungewollt abgenommen?
      </Etikett>
      <Unterzeile x={360} y={642} anker="middle">
        Bitte Bescheid geben, auch bei wenigen Kilo
      </Unterzeile>
    </Zeichnung>
  );
}
