import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch die Haut: links einzelne Pigmentzellen in der Oberhaut, in der Mitte ein
// Muttermal – ein Nest aus vielen Pigmentzellen, das die Haut leicht vorwölbt.
// In Bewegung sammeln sich die Zellen des Nests nacheinander.

const OBEN = 300; // Hautoberfläche
const EINZELN = [80, 150, 220, 520, 590, 650];
const NEST: [number, number][] = [
  [318, 322], [346, 312], [374, 308], [402, 314], [428, 324],
  [330, 346], [358, 338], [388, 336], [416, 346],
  [344, 368], [372, 362], [400, 368], [372, 388],
];

export default function Muttermale() {
  return (
    <Zeichnung titel="Schnitt durch die Haut: In der Oberhaut liegen einzelne Pigmentzellen. In der Mitte ein Muttermal, ein Nest aus vielen dicht liegenden Pigmentzellen, das die Haut leicht vorwölbt. Es ist gutartig und bleibt meist ein Leben lang gleich.">
      {/* Schichten mit sanfter Vorwölbung in der Mitte */}
      <rect x="40" y="450" width="640" height="130" rx="10" fill={F.petrolDunkel} />
      <rect x="40" y={OBEN + 30} width="640" height="130" fill={F.petrol} />
      <path
        d={`M40 ${OBEN} L270 ${OBEN} C310 ${OBEN} 320 ${OBEN - 22} 372 ${OBEN - 22} C424 ${OBEN - 22} 434 ${OBEN} 474 ${OBEN} L680 ${OBEN} L680 ${OBEN + 44} L40 ${OBEN + 44} Z`}
        fill={F.petrolHell}
      />
      <path
        d={`M40 ${OBEN} L270 ${OBEN} C310 ${OBEN} 320 ${OBEN - 22} 372 ${OBEN - 22} C424 ${OBEN - 22} 434 ${OBEN} 474 ${OBEN} L680 ${OBEN}`}
        fill="none"
        stroke={F.linie}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* einzelne Pigmentzellen */}
      {EINZELN.map((x) => (
        <circle key={x} cx={x} cy={OBEN + 36} r="8" fill={F.kupferHell} />
      ))}

      {/* das Nest */}
      <ellipse cx="372" cy="346" rx="78" ry="56" fill={F.kupfer} fillOpacity="0.3" />
      {NEST.map(([x, y], i) => (
        <Folge key={`${x}-${y}`} ab={0.5 + i * 0.18} von={0}>
          <circle cx={x} cy={y} r="11" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
        </Folge>
      ))}

      <Etikett x={372} y={110} anker="middle" farbe={F.kupferHell}>
        Muttermal
      </Etikett>
      <Unterzeile x={372} y={142} anker="middle">
        viele Pigmentzellen dicht beieinander
      </Unterzeile>
      <Zeiger von={[372, 156]} nach={[372, 300]} />

      <Etikett x={60} y={220}>
        Pigmentzellen
      </Etikett>
      <Unterzeile x={60} y={250}>
        geben der Haut Farbe
      </Unterzeile>
      <Zeiger von={[150, 262]} nach={[150, 330]} />

      <Unterzeile x={660} y={540} anker="end">
        Haut im Schnitt
      </Unterzeile>

      <Etikett x={360} y={640} anker="middle">
        Gutartig
      </Etikett>
      <Unterzeile x={360} y={672} anker="middle">
        bleibt meist ein Leben lang gleich
      </Unterzeile>
    </Zeichnung>
  );
}
