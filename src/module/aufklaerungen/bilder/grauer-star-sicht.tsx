import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Szene } from './augen-teile';

const R = 150;
const LINKS: [number, number] = [190, 340];
const RECHTS: [number, number] = [530, 340];

/** Wie man mit grauem Star sieht: verschwommen, blasser, die Sonne blendet. */
export default function GrauerStarSicht() {
  return (
    <Zeichnung titel="Zwei runde Ausblicke auf Haus, Baum und Uhr: links klar und kräftig, rechts beim grauen Star verschwommen, blass wie hinter Milchglas, die Sonne blendet mit hellem Hof">
      <defs>
        <radialGradient id="grauer-star-sicht-blendung">
          <stop offset="0" stopColor={F.creme} stopOpacity="0.95" />
          <stop offset="0.45" stopColor={F.creme} stopOpacity="0.5" />
          <stop offset="1" stopColor={F.creme} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform={`translate(${LINKS[0]} ${LINKS[1]})`}>
        <Szene id="grauer-star-sicht-klar" r={R} />
      </g>

      <g transform={`translate(${RECHTS[0]} ${RECHTS[1]})`}>
        <Szene id="grauer-star-sicht-trueb" r={R} unscharf={5}>
          <Folge ab={0.8} von={0} dauer={2.4}>
            <rect x={-R} y={-R} width={2 * R} height={2 * R} fill={F.creme} opacity="0.38" />
          </Folge>
          <Folge ab={2.4} von={0} dauer={1.6}>
            <circle cx="88" cy="-92" r="80" fill="url(#grauer-star-sicht-blendung)" />
          </Folge>
        </Szene>
      </g>

      <Etikett x={LINKS[0]} y={140} anker="middle">
        Gesund
      </Etikett>
      <Unterzeile x={LINKS[0]} y={540} anker="middle">
        klar und kräftig
      </Unterzeile>

      <Etikett x={RECHTS[0]} y={140} anker="middle" farbe={F.kupferHell}>
        Grauer Star
      </Etikett>
      <Unterzeile x={RECHTS[0]} y={540} anker="middle">
        trüb, blass, blendet
      </Unterzeile>

      <Unterzeile x={360} y={640} anker="middle" farbe={F.linie}>
        kommt langsam, über Jahre
      </Unterzeile>
    </Zeichnung>
  );
}
