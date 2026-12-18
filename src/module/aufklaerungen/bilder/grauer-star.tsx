import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { AugeSchnitt, LINSE, MAKULA } from './augen-teile';

const S = 0.72;
const OBEN: [number, number] = [430, 205];
const UNTEN: [number, number] = [430, 515];
const HOEHEN = [-18, 0, 18];

/** Auge im Schnitt, oben mit klarer Linse, unten mit getrübter Linse (grauer Star). */
export default function GrauerStar() {
  return (
    <Zeichnung titel="Zwei Augen im Schnitt: oben ist die Linse klar und das Licht trifft scharf auf die Netzhaut; unten ist die Linse trüb wie Milchglas, das Licht wird gestreut und kommt nur schwach an">
      <g transform={`translate(${OBEN[0]} ${OBEN[1]}) scale(${S})`}>
        <AugeSchnitt>
          {HOEHEN.map((y) => {
            const d = `M-440 ${y} L${LINSE[0] - 22} ${y} L${MAKULA[0]} ${MAKULA[1]}`;
            return (
              <g key={y}>
                <path d={d} fill="none" stroke={F.creme} strokeWidth="4" strokeLinejoin="round" opacity="0.85" />
                <Fluss d={d} farbe={F.creme} breite={9} dauer={1.6} />
              </g>
            );
          })}
        </AugeSchnitt>
      </g>

      <g transform={`translate(${UNTEN[0]} ${UNTEN[1]}) scale(${S})`}>
        <AugeSchnitt>
          {HOEHEN.map((y) => (
            <path key={y} d={`M-440 ${y} L${LINSE[0] - 22} ${y}`} fill="none" stroke={F.creme} strokeWidth="4" opacity="0.85" />
          ))}
          {/* Trübung legt sich über die Linse */}
          <Folge ab={0.8} von={0} dauer={2.4}>
            <ellipse cx={LINSE[0]} cy={LINSE[1]} rx="21" ry="45" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
            <g fill={F.kupfer}>
              <circle cx={LINSE[0] - 6} cy="-22" r="5" />
              <circle cx={LINSE[0] + 7} cy="4" r="6" />
              <circle cx={LINSE[0] - 4} cy="26" r="4" />
            </g>
          </Folge>
          {/* Gestreutes, schwaches Licht dahinter */}
          <Folge ab={2.6} von={0}>
            <g fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" opacity="0.8">
              <path d="M-78 -10 L-10 -70" />
              <path d="M-78 0 L10 -18" />
              <path d="M-78 10 L20 40" />
              <path d="M-78 20 L-20 90" />
              <path d="M-78 -24 L-40 -100" />
            </g>
          </Folge>
        </AugeSchnitt>
      </g>

      <Etikett x={40} y={72}>
        Klare Linse
      </Etikett>
      <Unterzeile x={40} y={104}>
        Licht trifft scharf
      </Unterzeile>

      <Etikett x={40} y={382} farbe={F.kupferHell}>
        Grauer Star
      </Etikett>
      <Unterzeile x={40} y={414}>
        Linse trüb, Licht streut
      </Unterzeile>

      <Zeiger von={[300, 640]} nach={[UNTEN[0] + LINSE[0] * S, UNTEN[1] + 36]} />
      <Etikett x={300} y={676} anker="middle" farbe={F.kupferHell}>
        Linse
      </Etikett>
      <Zeiger von={[590, 640]} nach={[UNTEN[0] + 72, UNTEN[1] + 74]} />
      <Etikett x={590} y={676} anker="middle">
        Netzhaut
      </Etikett>
    </Zeichnung>
  );
}
