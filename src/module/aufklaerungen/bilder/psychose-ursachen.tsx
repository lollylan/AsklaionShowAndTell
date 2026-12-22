import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Zwei Fässer: Links wenig Veranlagung, der Stress hat Platz. Rechts mehr Veranlagung, derselbe
// Stress bringt das Fass zum Überlaufen. In Bewegung kommt der Stress dazu, zuletzt die Tropfen.

const OBEN = 190;
const BODEN = 490;

function Fass({ x, veranlagung, ueberlauf }: { x: number; veranlagung: number; ueberlauf: boolean }) {
  const stress = 120;
  const yV = BODEN - veranlagung;
  const yS = yV - stress;
  return (
    <g>
      <rect x={x} y={yV} width="200" height={veranlagung} fill={F.petrolHell} />
      <Unterzeile x={x + 100} y={yV + veranlagung / 2 + 8} anker="middle" farbe={F.linie}>
        Veranlagung
      </Unterzeile>
      <Folge ab={1.2} von={0} dauer={1.4}>
        <rect x={x} y={yS} width="200" height={stress} fill={ueberlauf ? F.kupfer : F.leise} opacity={ueberlauf ? 0.9 : 0.55} />
        <Unterzeile x={x + 100} y={yS + stress / 2 + 8} anker="middle" farbe={F.linie}>
          Stress
        </Unterzeile>
      </Folge>
      <path
        d={`M${x} ${OBEN} L${x} ${BODEN} L${x + 200} ${BODEN} L${x + 200} ${OBEN}`}
        fill="none"
        stroke={F.linie}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {ueberlauf && (
        <Folge ab={2.8} von={0}>
          {[
            [x - 16, 214],
            [x - 22, 262],
            [x - 14, 312],
            [x + 216, 220],
            [x + 222, 270],
            [x + 214, 322],
          ].map(([cx, cy]) => (
            <path
              key={`${cx}${cy}`}
              d={`M${cx} ${cy - 14} C${cx + 10} ${cy} ${cx + 9} ${cy + 10} ${cx} ${cy + 10} C${cx - 9} ${cy + 10} ${cx - 10} ${cy} ${cx} ${cy - 14} Z`}
              fill={F.kupferHell}
            />
          ))}
        </Folge>
      )}
    </g>
  );
}

export default function PsychoseUrsachen() {
  return (
    <Zeichnung titel="Zwei Fässer im Vergleich. Im linken ist wenig Veranlagung, der Stress passt noch hinein und es bleibt stabil. Im rechten ist mehr Veranlagung, derselbe Stress bringt das Fass zum Überlaufen: eine Psychose entsteht.">
      <Etikett x={360} y={70} anker="middle">
        Veranlagung und Stress zusammen
      </Etikett>
      <Unterzeile x={360} y={104} anker="middle">
        Krisen, Schlafmangel, Drogen
      </Unterzeile>

      <Fass x={80} veranlagung={70} ueberlauf={false} />
      <Fass x={440} veranlagung={180} ueberlauf />

      <Etikett x={180} y={552} anker="middle">
        bleibt stabil
      </Etikett>
      <Etikett x={540} y={552} anker="middle" farbe={F.kupferHell}>
        läuft über
      </Etikett>
      <Unterzeile x={540} y={584} anker="middle">
        Psychose
      </Unterzeile>

      <Unterzeile x={360} y={660} anker="middle">
        Niemand ist schuld daran
      </Unterzeile>
    </Zeichnung>
  );
}
