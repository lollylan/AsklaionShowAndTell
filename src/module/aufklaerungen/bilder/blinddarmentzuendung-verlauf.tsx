import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Drei Stufen nebeneinander: Der Eingang des Wurmfortsatzes ist verlegt, die Wand entzündet
// sich und schwillt an, zuletzt bricht sie durch. In Bewegung erscheinen die Stufen nacheinander.

const EITER: [number, number, number][] = [
  [556, 470, 7],
  [540, 500, 6],
  [572, 512, 8],
  [606, 520, 6],
  [634, 498, 7],
  [622, 468, 5],
  [590, 548, 6],
  [548, 540, 5],
];

function Stufe({ x, entzuendet = false, offen = false }: { x: number; entzuendet?: boolean; offen?: boolean }) {
  const wurm = offen
    ? `M${x} 318 C${x - 26} 360 ${x + 26} 400 ${x + 4} 436`
    : `M${x} 318 C${x - 26} 360 ${x + 26} 410 ${x} 460`;
  const dicke = entzuendet ? 34 : 16;
  return (
    <g>
      <path d={wurm} {...KONTUR} strokeWidth={dicke + 8} strokeLinecap={offen ? 'butt' : 'round'} />
      <path
        d={wurm}
        {...KONTUR}
        stroke={entzuendet ? F.kupfer : F.petrolHell}
        strokeWidth={dicke}
        strokeLinecap={offen ? 'butt' : 'round'}
      />
      {/* Anfang des Dickdarms */}
      <path
        d={`M${x - 72} 150 L${x - 72} 262 C${x - 72} 330 ${x + 72} 330 ${x + 72} 262 L${x + 72} 150`}
        {...KONTUR}
        fill={F.petrol}
      />
      {/* Verschluss am Eingang */}
      <circle cx={x} cy={306} r="9" fill={F.creme} stroke={F.tief} strokeWidth="2" />
    </g>
  );
}

export default function BlinddarmentzuendungVerlauf() {
  return (
    <Zeichnung
      spiegelbar
      titel="Drei Stufen der Blinddarmentzündung: Erst ist der Eingang des Wurmfortsatzes verstopft, dann entzündet sich die Wand und schwillt an, zuletzt bricht sie durch und Eiter gelangt in den Bauchraum."
    >
      <Stufe x={130} />
      <Folge ab={1.2}>
        <Pfeil d="M222 390 L262 390" farbe={F.leise} />
        <Stufe x={360} entzuendet />
      </Folge>
      <Folge ab={2.6}>
        <Pfeil d="M452 390 L492 390" farbe={F.leise} />
        <Stufe x={590} entzuendet offen />
        <g fill={F.kupferHell}>
          {EITER.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      </Folge>

      <Unterzeile x={130} y={120} anker="middle">
        Dickdarm
      </Unterzeile>
      <Unterzeile x={130} y={520} anker="middle">
        Wurmfortsatz
      </Unterzeile>

      <Etikett x={130} y={590} anker="middle">
        verstopft
      </Etikett>
      <Unterzeile x={130} y={620} anker="middle">
        Schleim staut sich
      </Unterzeile>

      <Folge ab={1.2}>
        <Etikett x={360} y={590} anker="middle" farbe={F.kupferHell}>
          entzündet
        </Etikett>
        <Unterzeile x={360} y={620} anker="middle">
          Wand schwillt an
        </Unterzeile>
      </Folge>

      <Folge ab={2.6}>
        <Etikett x={590} y={590} anker="middle" farbe={F.kupferHell}>
          Durchbruch
        </Etikett>
        <Unterzeile x={590} y={620} anker="middle">
          Eiter im Bauchraum
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={690} anker="middle">
        Deshalb wird nicht lange abgewartet.
      </Unterzeile>
    </Zeichnung>
  );
}
