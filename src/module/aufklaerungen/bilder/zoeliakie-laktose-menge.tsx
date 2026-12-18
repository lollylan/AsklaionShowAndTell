import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Milchglas } from './ced-teile';

/** Milchprodukte von viel bis kaum Laktose; kleine Mengen zum Essen gehen meist. */
export default function ZoeliakieLaktoseMenge() {
  return (
    <Zeichnung
      spiegelbar
      titel="Eine Reihe von viel zu kaum Laktose: ein Glas Milch enthält viel, ein Joghurt etwas, Hartkäse und Butter kaum. Darunter: Kleine Mengen zu einer Mahlzeit gehen meist gut"
    >
      {/* Milch */}
      <Folge ab={0.4}>
        <g transform="translate(130 250)">
          <Milchglas voll={0.85} />
        </g>
        <Etikett x={130} y={380} anker="middle">
          Milch
        </Etikett>
      </Folge>

      {/* Joghurt */}
      <Folge ab={1.1}>
        <path d="M310 214 L410 214 L398 304 Q396 316 384 316 L336 316 Q324 316 322 304 Z" {...KONTUR} fill={F.creme} />
        <path d="M302 200 L418 200 L418 216 L302 216 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M326 252 L394 252" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
        <Etikett x={360} y={380} anker="middle">
          Joghurt
        </Etikett>
      </Folge>

      {/* Hartkäse und Butter */}
      <Folge ab={1.8}>
        <path d="M530 306 L530 240 L640 196 L650 306 Z" {...KONTUR} fill={F.kupferHell} />
        <circle cx="566" cy="270" r="10" fill={F.kupfer} />
        <circle cx="610" cy="250" r="7" fill={F.kupfer} />
        <circle cx="616" cy="286" r="9" fill={F.kupfer} />
        <Etikett x={590} y={380} anker="middle">
          Hartkäse
        </Etikett>
        <Unterzeile x={590} y={414} anker="middle">
          und Butter
        </Unterzeile>
      </Folge>

      {/* Skala */}
      <defs>
        <linearGradient id="zoeliakie-laktose-menge-verlauf" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={F.kupfer} />
          <stop offset="1" stopColor={F.petrol} />
        </linearGradient>
      </defs>
      <rect x="80" y="470" width="560" height="22" rx="11" fill="url(#zoeliakie-laktose-menge-verlauf)" />
      <rect x="80" y="470" width="560" height="22" rx="11" {...KONTUR} strokeWidth="3" />
      <Unterzeile x={80} y={530} farbe={F.kupferHell}>
        viel Laktose
      </Unterzeile>
      <Unterzeile x={640} y={530} anker="end">
        kaum Laktose
      </Unterzeile>

      <Folge ab={2.8}>
        <Etikett x={360} y={620} anker="middle">
          kleine Mengen zum Essen gehen meist
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
