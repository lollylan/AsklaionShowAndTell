import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const MITTEN = [150, 230, 310, 390, 470, 550, 630];
const BALKEN = [40, 150, 30, 18, 18, 26, 36];
const BASIS_OBEN = 270;
const BASIS_UNTEN = 610;

/**
 * Belastungsintoleranz bei ME/CFS: oben die Aktivität an sieben Tagen, am zweiten Tag eine große
 * Anstrengung; unten die Kraft, die erst verzögert einbricht und tagelang unten bleibt.
 */
export default function LongCovidCrash() {
  return (
    <Zeichnung titel="Oben die Aktivität an sieben Tagen, am zweiten Tag eine große Anstrengung. Unten die Kraft: Sie bricht verzögert ein, ein bis zwei Tage später, und bleibt mehrere Tage unten. Das ist der Crash">
      <Etikett x={40} y={92}>
        Aktivität
      </Etikett>
      <line x1="100" y1={BASIS_OBEN} x2="680" y2={BASIS_OBEN} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {MITTEN.map((x, i) => (
        <Folge key={x} ab={0.4 + i * 0.45}>
          <rect
            x={x - 26}
            y={BASIS_OBEN - BALKEN[i]}
            width="52"
            height={BALKEN[i]}
            rx="6"
            fill={i === 1 ? F.kupfer : F.petrolHell}
            stroke={F.linie}
            strokeWidth="3"
          />
        </Folge>
      ))}

      {/* verzögert */}
      <Folge ab={1.4}>
        <Pfeil d={`M${MITTEN[1]} 296 Q${MITTEN[2]} 340 ${MITTEN[3] - 6} 300`} farbe={F.kupferHell} breite={4} />
        <Unterzeile x={MITTEN[2]} y={372} anker="middle">
          verzögert
        </Unterzeile>
      </Folge>

      <Etikett x={40} y={420}>
        Kraft
      </Etikett>
      <line x1="100" y1={BASIS_UNTEN} x2="680" y2={BASIS_UNTEN} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Unterzeile x={680} y={BASIS_UNTEN + 40} anker="end">
        Tage
      </Unterzeile>
      <Wachsen
        d={`M110 460 L${MITTEN[1]} 460 Q${MITTEN[2]} 460 ${MITTEN[2] + 30} 520 Q${MITTEN[3] - 20} 580 ${MITTEN[3]} 582 L${MITTEN[4]} 586 Q${MITTEN[5]} 584 ${MITTEN[5] + 30} 530 Q${MITTEN[6] - 20} 494 670 492`}
        farbe={F.linie}
        breite={6}
        ab={0.6}
        dauer={3.4}
      />

      <Folge ab={2.6}>
        <Etikett x={MITTEN[4] - 20} y={474} anker="middle" farbe={F.kupferHell}>
          Crash
        </Etikett>
        <Unterzeile x={MITTEN[4] - 20} y={506} anker="middle">
          hält Tage an
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
