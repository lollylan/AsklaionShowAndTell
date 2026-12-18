import { Etikett, F, Unterzeile, Zeichnung } from './bausteine';
import { Szene } from './augen-teile';

const R = 150;
const LINKS: [number, number] = [190, 340];
const RECHTS: [number, number] = [530, 340];

/** Wie man mit Makuladegeneration sieht: die Mitte verschwimmt, der Rand bleibt. */
export default function Makuladegeneration() {
  return (
    <Zeichnung titel="Zwei runde Ausblicke auf Haus, Baum und Uhr: links gesund und klar; rechts bei Makuladegeneration ein verschwommener dunkler Fleck genau in der Mitte über der Uhr, Haus und Baum am Rand sind noch zu sehen">
      <defs>
        <filter id="makuladegeneration-weich" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <g transform={`translate(${LINKS[0]} ${LINKS[1]})`}>
        <Szene id="makuladegeneration-klar" r={R} />
      </g>

      <g transform={`translate(${RECHTS[0]} ${RECHTS[1]})`}>
        <Szene id="makuladegeneration-amd" r={R}>
          <g className="makuladegeneration-fleck">
            <circle cx="0" cy="-6" r="58" fill={F.tief} opacity="0.92" filter="url(#makuladegeneration-weich)" />
          </g>
        </Szene>
      </g>

      <Etikett x={LINKS[0]} y={140} anker="middle">
        Gesund
      </Etikett>
      <Unterzeile x={LINKS[0]} y={540} anker="middle">
        alles klar
      </Unterzeile>

      <Etikett x={RECHTS[0]} y={140} anker="middle" farbe={F.kupferHell}>
        Makuladegeneration
      </Etikett>
      <Unterzeile x={RECHTS[0]} y={540} anker="middle">
        Mitte fehlt, Rand bleibt
      </Unterzeile>

      <Unterzeile x={360} y={640} anker="middle" farbe={F.linie}>
        Lesen und Gesichter fallen schwer
      </Unterzeile>
    </Zeichnung>
  );
}
