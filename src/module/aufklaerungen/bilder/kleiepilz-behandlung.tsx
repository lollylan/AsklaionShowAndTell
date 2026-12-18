import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Flasche, Hefe, Sonne } from './haut-flecken-teile';
import { Verboten } from './kacheln-teile';

const LINIE_Y = 330;

/** Ablauf: Shampoo einige Tage, der Pilz ist rasch weg, die Hautfarbe braucht Wochen bis Monate; danach vorbeugen. */
export default function KleiepilzBehandlung() {
  return (
    <Zeichnung titel="Zeitleiste in drei Schritten: einige Tage Pilzshampoo auf die Haut; der Pilz ist rasch weg; die Hautfarbe gleicht sich erst nach Wochen bis Monaten an. Darunter hervorgehoben: vorbeugend einmal im Monat und vor dem Sommer">
      <Pfeil d={`M70 ${LINIE_Y} L660 ${LINIE_Y}`} farbe={F.leise} breite={4} />

      {/* 1: Shampoo */}
      <Folge ab={0.4}>
        <g transform="translate(140 200) scale(0.8)">
          <Flasche />
        </g>
        <circle cx="140" cy={LINIE_Y} r="11" fill={F.linie} />
        <Etikett x={140} y={400} anker="middle">
          Pilzshampoo
        </Etikett>
        <Unterzeile x={140} y={432} anker="middle">
          einige Tage
        </Unterzeile>
      </Folge>

      {/* 2: Pilz weg */}
      <Folge ab={1.4}>
        <g transform="translate(350 210)">
          <Hefe x={6} y={0} s={2} />
          <Verboten r={58} />
        </g>
        <circle cx="350" cy={LINIE_Y} r="11" fill={F.linie} />
        <Etikett x={350} y={400} anker="middle">
          Pilz weg
        </Etikett>
        <Unterzeile x={350} y={432} anker="middle">
          rasch
        </Unterzeile>
      </Folge>

      {/* 3: Hautfarbe gleicht sich an */}
      <Folge ab={2.4}>
        <circle cx="560" cy="210" r="64" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <circle className="kleiepilz-behandlung-fleck" cx="560" cy="210" r="36" fill={F.creme} opacity="0.12" />
        <circle cx="560" cy={LINIE_Y} r="11" fill={F.linie} />
        <Etikett x={560} y={400} anker="middle">
          Hautfarbe
        </Etikett>
        <Unterzeile x={560} y={432} anker="middle" farbe={F.kupferHell}>
          Wochen bis Monate
        </Unterzeile>
      </Folge>

      {/* vorbeugen */}
      <Folge ab={3.6}>
        <rect x="60" y="500" width="600" height="160" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <g transform="translate(120 584) scale(0.55)">
          <Flasche />
        </g>
        <g transform="translate(205 552)">
          <Sonne r={16} />
        </g>
        <Etikett x={270} y={566} farbe={F.kupferHell}>
          vorbeugend
        </Etikett>
        <Unterzeile x={270} y={604}>
          einmal im Monat,
        </Unterzeile>
        <Unterzeile x={270} y={632}>
          und vor dem Sommer
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
