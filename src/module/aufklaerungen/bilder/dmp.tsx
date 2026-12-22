import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Das Behandlungsprogramm als Kreis um die Person: Kontrollen, Ziele, Schulung, abgestimmte
// Behandlung. Der Ring zeichnet sich einmal rundherum.

const MX = 360;
const MY = 380;
const R = 190;

const WINKEL = [-90, 0, 90, 180];

function punkt(winkel: number): [number, number] {
  const w = (winkel * Math.PI) / 180;
  return [MX + R * Math.cos(w), MY + R * Math.sin(w)];
}

export default function Dmp() {
  return (
    <Zeichnung titel="Ein strukturiertes Behandlungsprogramm: Rund um die Patientin oder den Patienten stehen regelmäßige Kontrollen, gemeinsam vereinbarte Ziele, Schulungen für den Alltag und eine abgestimmte Behandlung.">
      <circle cx={MX} cy={MY} r={R} fill="none" stroke={F.petrolDunkel} strokeWidth="14" />
      <Wachsen
        d={`M${MX} ${MY - R} A${R} ${R} 0 1 1 ${MX - 0.1} ${MY - R}`}
        farbe={F.petrolHell}
        breite={14}
        dauer={4}
        ab={0.3}
      />

      {/* Person in der Mitte */}
      <g {...KONTUR}>
        <circle cx={MX} cy={MY - 50} r="30" fill={F.petrol} />
        <path d={`M${MX - 62} ${MY + 70} C${MX - 62} ${MY - 4} ${MX + 62} ${MY - 4} ${MX + 62} ${MY + 70} Z`} fill={F.petrol} />
      </g>

      {WINKEL.map((winkel, i) => {
        const [x, y] = punkt(winkel);
        return (
          <Folge key={winkel} ab={0.3 + i * 1}>
            <circle cx={x} cy={y} r="30" fill={i === 0 ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="4" />
            <path d={`M${x - 13} ${y + 1} L${x - 3} ${y + 11} L${x + 14} ${y - 9}`} {...KONTUR} strokeWidth="6" />
          </Folge>
        );
      })}

      {/* Beschriftung: oben und unten außerhalb, links und rechts neben dem Ring */}
      <Etikett x={360} y={70} anker="middle">
        Kontrollen
      </Etikett>
      <Unterzeile x={360} y={102} anker="middle">
        regelmäßig
      </Unterzeile>
      <Etikett x={360} y={648} anker="middle">
        Schulung
      </Etikett>
      <Unterzeile x={360} y={680} anker="middle">
        für den Alltag
      </Unterzeile>
      <Etikett x={594} y={374}>
        Ziele
      </Etikett>
      <Unterzeile x={594} y={404}>
        gemeinsam
      </Unterzeile>
      <Etikett x={126} y={374} anker="end">
        Plan
      </Etikett>
      <Unterzeile x={126} y={404} anker="end">
        abgestimmt
      </Unterzeile>
    </Zeichnung>
  );
}
