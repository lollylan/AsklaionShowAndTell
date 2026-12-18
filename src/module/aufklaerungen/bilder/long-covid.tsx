import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const ACHSE_Y = 330;
const X4 = 260;
const X12 = 460;

/**
 * Zeitverlauf der Kraft nach einem Infekt: Die meisten erholen sich (Petrol), bei manchen bleibt
 * die Kraft gering (Kupfer). Darunter: ab vier Wochen Long COVID, ab zwölf Wochen Post-COVID.
 */
export default function LongCovid() {
  return (
    <Zeichnung titel="Verlauf der Kraft nach einem Infekt: Nach dem Infekt sinkt die Kraft; bei den meisten steigt sie wieder an, bei manchen bleibt sie niedrig. Darunter die Zeitachse: Beschwerden nach vier Wochen heißen Long COVID, nach zwölf Wochen Post-COVID">
      {/* Virus */}
      <g transform="translate(130 92)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((w) => (
          <line
            key={w}
            x1={26 * Math.cos((w * Math.PI) / 180)}
            y1={26 * Math.sin((w * Math.PI) / 180)}
            x2={38 * Math.cos((w * Math.PI) / 180)}
            y2={38 * Math.sin((w * Math.PI) / 180)}
            stroke={F.kupferHell}
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((w) => (
          <circle key={w} cx={40 * Math.cos((w * Math.PI) / 180)} cy={40 * Math.sin((w * Math.PI) / 180)} r="6" fill={F.kupferHell} />
        ))}
        <circle r="26" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </g>
      <Etikett x={182} y={102}>
        Infekt
      </Etikett>

      {/* Achsen */}
      <path d={`M80 150 L80 ${ACHSE_Y}`} {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Pfeil d={`M80 ${ACHSE_Y} L670 ${ACHSE_Y}`} farbe={F.leise} breite={3} />
      <Unterzeile x={70} y={170} anker="end">
        Kraft
      </Unterzeile>
      {[X4, X12].map((x) => (
        <line key={x} x1={x} y1={ACHSE_Y - 10} x2={x} y2={ACHSE_Y + 10} stroke={F.leise} strokeWidth="3" />
      ))}
      <Unterzeile x={X4} y={ACHSE_Y + 40} anker="middle">
        4 Wochen
      </Unterzeile>
      <Unterzeile x={X12} y={ACHSE_Y + 40} anker="middle">
        12 Wochen
      </Unterzeile>

      {/* Kraft vor dem Infekt und Absturz */}
      <path d="M84 170 L130 170 Q150 170 160 230 Q168 270 190 274" {...KONTUR} strokeWidth="6" />
      {/* die meisten erholen sich */}
      <Wachsen d="M190 274 Q240 276 280 220 Q320 172 400 172 L650 172" farbe={F.petrolHell} breite={6} ab={0.6} dauer={2} />
      {/* bei manchen bleibt die Kraft gering */}
      <Wachsen
        d="M190 274 Q240 280 290 266 Q340 252 380 268 Q420 284 460 266 Q510 248 560 268 Q600 282 650 268"
        farbe={F.kupfer}
        breite={6}
        ab={1.8}
        dauer={3}
      />

      {/* Bezeichnungen */}
      <Folge ab={3.6}>
        <path d={`M${X4} 420 L${X4} 432 L660 432 L660 420`} {...KONTUR} stroke={F.kupferHell} strokeWidth="3" />
        <Etikett x={X4} y={478}>
          Long COVID
        </Etikett>
      </Folge>
      <Folge ab={4.4}>
        <path d={`M${X12} 540 L${X12} 552 L660 552 L660 540`} {...KONTUR} stroke={F.kupfer} strokeWidth="3" />
        <Etikett x={X12} y={598}>
          Post-COVID
        </Etikett>
      </Folge>

      {/* Erklärung der beiden Linien */}
      <Folge ab={5.0}>
        <line x1="80" y1="656" x2="130" y2="656" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
        <Unterzeile x={144} y={664}>
          meist besser
        </Unterzeile>
        <line x1="360" y1="656" x2="410" y2="656" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <Unterzeile x={424} y={664}>
          bei manchen nicht
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
