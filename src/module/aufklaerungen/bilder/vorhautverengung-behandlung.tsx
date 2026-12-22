import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Tube } from './mann-teile';

/** Zwei Stufen: zuerst vier Wochen Kortisonsalbe, reicht das nicht, die Operation. */
export default function VorhautverengungBehandlung() {
  return (
    <Zeichnung titel="Zwei Stufen der Behandlung. Zuerst Kortisonsalbe, ein- bis zweimal täglich über vier Wochen, dargestellt als vier Wochenfelder. Reicht das nicht, folgt die Operation: Die Vorhaut wird entfernt oder erweitert">
      <rect x="60" y="50" width="600" height="280" rx="26" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <g transform="translate(160 150)">
        <Tube />
      </g>
      <Etikett x={270} y={120}>
        Kortisonsalbe
      </Etikett>
      <Unterzeile x={270} y={156}>
        ein- bis zweimal täglich
      </Unterzeile>
      {[0, 1, 2, 3].map((i) => (
        <Folge key={i} ab={0.8 + i * 0.7}>
          <rect x={270 + i * 92} y="190" width="78" height="64" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <path d={`M${290 + i * 92} 224 L${304 + i * 92} 238 L${330 + i * 92} 208`} {...KONTUR} />
        </Folge>
      ))}
      <Unterzeile x={270} y={296}>
        vier Wochen lang
      </Unterzeile>

      <Folge ab={3.8}>
        <Pfeil d="M360 344 L360 396" farbe={F.leise} />
        <Unterzeile x={384} y={378}>
          reicht das nicht
        </Unterzeile>
      </Folge>

      <Folge ab={4.6}>
        <rect x="60" y="410" width="600" height="230" rx="26" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="3" />
        {/* Skalpell */}
        <g transform="translate(160 525) rotate(-35)">
          <rect x="-70" y="-9" width="84" height="18" rx="6" fill={F.leise} stroke={F.linie} strokeWidth="4" />
          <path d="M14 -9 L74 -9 Q58 12 14 9 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        </g>
        <Etikett x={270} y={500} farbe={F.kupferHell}>
          Operation
        </Etikett>
        <Unterzeile x={270} y={540} farbe={F.linie}>
          Vorhaut entfernen
        </Unterzeile>
        <Unterzeile x={270} y={574}>
          oder erweitern und erhalten
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
