import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Aehre } from './ced-teile';
import { Verboten } from './kacheln-teile';

/** Was Gluten enthält und was nicht; unten das Zeichen mit der durchgestrichenen Ähre. */
export default function ZoeliakieLaktoseGlutenfrei() {
  return (
    <Zeichnung titel="Links Getreide mit Gluten: Weizen, Dinkel, Roggen, Gerste. Rechts glutenfrei: Reis, Mais, Kartoffeln, Hirse. Unten das Zeichen mit der durchgestrichenen Ähre: darauf achten, schon Krümel schaden">
      {/* mit Gluten */}
      <Folge ab={0.4}>
        <Etikett x={190} y={70} anker="middle" farbe={F.kupferHell}>
          mit Gluten
        </Etikett>
        {[115, 165, 215, 265].map((x) => (
          <g key={x} transform={`translate(${x} 225) scale(0.78)`}>
            <Aehre />
          </g>
        ))}
        <Unterzeile x={190} y={366} anker="middle">
          Weizen, Dinkel,
        </Unterzeile>
        <Unterzeile x={190} y={396} anker="middle">
          Roggen, Gerste
        </Unterzeile>
      </Folge>

      <path d="M360 50 L360 410" stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />

      {/* glutenfrei */}
      <Folge ab={1.4}>
        <Etikett x={530} y={70} anker="middle">
          glutenfrei
        </Etikett>
        {/* Schale Reis */}
        <path d="M410 232 L490 232 Q486 286 450 290 Q414 286 410 232 Z" {...KONTUR} fill={F.petrol} />
        <g fill={F.creme}>
          {[
            [424, 222],
            [440, 214],
            [456, 220],
            [472, 214],
            [484, 224],
            [448, 204],
            [464, 202],
          ].map(([x, y]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="7" ry="4" />
          ))}
        </g>
        {/* Maiskolben */}
        <ellipse cx="540" cy="220" rx="22" ry="58" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <path d="M528 176 L528 264 M540 166 L540 274 M552 176 L552 264 M522 200 L558 200 M520 222 L560 222 M522 244 L558 244" stroke={F.kupfer} strokeWidth="2" opacity="0.6" />
        <path d="M540 290 Q506 262 512 208 Q524 252 540 270 Q556 252 568 208 Q574 262 540 290 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        {/* Kartoffel */}
        <path d="M596 246 C594 220 618 206 640 214 C662 222 664 250 652 270 C640 290 600 284 596 246 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <g fill={F.kupferHell}>
          <circle cx="616" cy="236" r="3" />
          <circle cx="640" cy="252" r="3" />
          <circle cx="622" cy="266" r="3" />
        </g>
        <Unterzeile x={530} y={366} anker="middle">
          Reis, Mais,
        </Unterzeile>
        <Unterzeile x={530} y={396} anker="middle">
          Kartoffeln, Hirse
        </Unterzeile>
      </Folge>

      {/* Zeichen */}
      <Folge ab={2.4}>
        <rect x="60" y="460" width="600" height="190" rx="24" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <g transform="translate(160 555) scale(0.62)">
          <Aehre farbe={F.creme} />
          <Verboten r={100} />
        </g>
        <Etikett x={260} y={546}>
          auf das Zeichen achten
        </Etikett>
        <Unterzeile x={260} y={584}>
          schon Krümel schaden
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
