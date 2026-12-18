import { Etikett, F, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const HAUT = 360;
const KNOCHEN = 432;

/** Gewebe zwischen Haut und Knochen für ein Feld von x1 bis x2; die Hautlinie zeichnet der Aufrufer. */
function Feld({ x1, x2 }: { x1: number; x2: number }) {
  return (
    <g>
      <rect x={x1} y={HAUT} width={x2 - x1} height={KNOCHEN - HAUT} fill={F.petrol} />
      <rect x={x1 + 10} y={KNOCHEN} width={x2 - x1 - 20} height="110" rx="34" fill={F.creme} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Schnitt durch Haut, Schleimbeutel und Knochen: links flach und gesund, rechts prall gefüllt. */
export default function Schleimbeutelentzuendung() {
  return (
    <Zeichnung titel="Schnittbild, links gesund: zwischen Haut und Knochen liegt ein flacher Schleimbeutel. Rechts entzündet: der Schleimbeutel ist prall mit Flüssigkeit gefüllt und wölbt die Haut nach außen">
      <Etikett x={190} y={110} anker="middle">
        gesund
      </Etikett>
      <Etikett x={530} y={110} anker="middle" farbe={F.kupferHell}>
        entzündet
      </Etikett>

      {/* links: flacher Schleimbeutel */}
      <Feld x1={50} x2={330} />
      <line x1="50" y1={HAUT} x2="330" y2={HAUT} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="190" cy={KNOCHEN - 12} rx="80" ry="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <Unterzeile x={190} y={250} anker="middle">
        Schleimbeutel
      </Unterzeile>
      <Zeiger von={[190, 262]} nach={[190, KNOCHEN - 14]} />

      {/* rechts: geschwollener Schleimbeutel wölbt die Haut */}
      <Feld x1={390} x2={670} />
      <path d={`M390 ${HAUT} H420 M640 ${HAUT} H670`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <g className="schleimbeutelentzuendung-schwellung">
        <path d={`M420 ${HAUT + 2} Q530 196 640 ${HAUT + 2} Z`} fill={F.petrol} />
        <path d={`M420 ${HAUT} Q530 196 640 ${HAUT}`} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="530" cy={KNOCHEN - 52} rx="86" ry="52" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </g>
      <Unterzeile x={530} y={190} anker="middle">
        voll Flüssigkeit
      </Unterzeile>
      <Zeiger von={[560, 200]} nach={[560, 360]} />

      <Unterzeile x={360} y={620} anker="middle">
        Knochen
      </Unterzeile>
      <Zeiger von={[300, 610]} nach={[250, 540]} />
      <Zeiger von={[420, 610]} nach={[470, 540]} />
      <Unterzeile x={360} y={300} anker="middle">
        Haut
      </Unterzeile>
      <Zeiger von={[340, 310]} nach={[300, HAUT]} />
    </Zeichnung>
  );
}
