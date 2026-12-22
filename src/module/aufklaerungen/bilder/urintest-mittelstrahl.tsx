import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Becher } from './urintest';

// Mittelstrahlurin: Der Strahl in drei Teilen. Der Anfang geht in die Toilette, die Mitte in
// den Becher, der Rest wieder in die Toilette.

const SPALTEN = [130, 360, 590];
const STRAHL = 150;
const BODEN = 440;

function Toilette({ x }: { x: number }) {
  return (
    <g>
      <path
        d={`M${x - 62} ${BODEN - 100} C${x - 62} ${BODEN - 30} ${x - 30} ${BODEN - 8} ${x - 22} ${BODEN} L${x + 22} ${BODEN} C${x + 30} ${BODEN - 8} ${x + 62} ${BODEN - 30} ${x + 62} ${BODEN - 100} Z`}
        {...KONTUR}
        fill={F.petrol}
      />
      <ellipse cx={x} cy={BODEN - 100} rx="70" ry="16" {...KONTUR} fill={F.petrolDunkel} />
    </g>
  );
}

export default function UrintestMittelstrahl() {
  const [a, b, c] = SPALTEN;
  const weg = (x: number, bis: number) => `M${x} ${STRAHL + 26} L${x} ${bis}`;
  return (
    <Zeichnung titel="Mittelstrahlurin gewinnen: Die erste Portion läuft in die Toilette, der mittlere Teil wird im Becher aufgefangen, der Rest geht wieder in die Toilette. Den Becher nur außen anfassen.">
      {/* Der Strahl als Band in drei Abschnitten */}
      <rect x="40" y={STRAHL - 22} width="190" height="44" rx="22" fill={F.petrolHell} />
      <rect x="250" y={STRAHL - 22} width="220" height="44" rx="22" fill={F.kupfer} />
      <rect x="490" y={STRAHL - 22} width="190" height="44" rx="22" fill={F.petrolHell} />
      <Etikett x={a} y={STRAHL - 44} anker="middle">
        Anfang
      </Etikett>
      <Etikett x={b} y={STRAHL - 44} anker="middle" farbe={F.kupferHell}>
        Mitte
      </Etikett>
      <Etikett x={c} y={STRAHL - 44} anker="middle">
        Ende
      </Etikett>

      <Pfeil d={weg(a, BODEN - 130)} farbe={F.leise} />
      <Fluss d={weg(a, BODEN - 130)} ab={0.4} />
      <Toilette x={a} />

      <Folge ab={1.6}>
        <Pfeil d={weg(b, BODEN - 150)} farbe={F.kupferHell} />
        <Becher x={b} y={BODEN} />
      </Folge>
      <Fluss d={weg(b, BODEN - 150)} farbe={F.kupferHell} ab={1.6} />

      <Folge ab={3}>
        <Pfeil d={weg(c, BODEN - 130)} farbe={F.leise} />
        <Toilette x={c} />
      </Folge>
      <Fluss d={weg(c, BODEN - 130)} ab={3} />

      <Unterzeile x={a} y={490} anker="middle">
        in die Toilette
      </Unterzeile>
      <Folge ab={1.6}>
        <Etikett x={b} y={492} anker="middle" farbe={F.kupferHell}>
          in den Becher
        </Etikett>
        <Unterzeile x={b} y={522} anker="middle">
          etwa halb voll
        </Unterzeile>
      </Folge>
      <Folge ab={3}>
        <Unterzeile x={c} y={490} anker="middle">
          in die Toilette
        </Unterzeile>
      </Folge>

      <path d="M120 580 L600 580" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Etikett x={360} y={630} anker="middle">
        Becher nur außen anfassen
      </Etikett>
      <Unterzeile x={360} y={662} anker="middle">
        Strahl nicht unterbrechen
      </Unterzeile>
    </Zeichnung>
  );
}
