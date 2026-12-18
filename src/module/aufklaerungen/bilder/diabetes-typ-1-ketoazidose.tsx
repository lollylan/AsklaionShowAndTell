import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Verboten } from './kacheln-teile';

const ICON_X = 160;
const TEXT_X = 290;
const STUFEN = [140, 340, 540];

/** Insulin als Schlüssel. */
function Schluessel() {
  return (
    <g fill="none" stroke={F.creme} strokeWidth="6" strokeLinecap="round">
      <circle cx="0" cy="-22" r="14" />
      <path d="M0 -8 L0 38 M0 18 L12 18 M0 30 L12 30" />
    </g>
  );
}

/** Kleine Säure-Teilchen (Ketone) als Dreiecke. */
function Keton({ x, y }: { x: number; y: number }) {
  return <polygon points={`${x},${y - 10} ${x + 10},${y + 8} ${x - 10},${y + 8}`} fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2" />;
}

const KETONE_ZELLE: [number, number][] = [
  [ICON_X + 78, STUFEN[1] - 30],
  [ICON_X + 92, STUFEN[1] + 10],
  [ICON_X + 70, STUFEN[1] + 44],
];
const KETONE_BLUT: [number, number][] = [
  [80, STUFEN[2] - 14],
  [118, STUFEN[2] + 14],
  [156, STUFEN[2] - 12],
  [196, STUFEN[2] + 12],
  [236, STUFEN[2] - 14],
];

/** Ketoazidose: Ohne Insulin baut der Körper Fett ab, die Ketone machen das Blut sauer. */
export default function DiabetesTyp1Ketoazidose() {
  return (
    <Zeichnung titel="Drei Stufen von oben nach unten: Insulin fehlt; der Körper baut Fett ab, dabei entstehen Ketone; das Blut wird sauer – ein Notfall fürs Krankenhaus. Zeichen sind Durst, Erbrechen und tiefes Atmen">
      {/* 1: Insulin fehlt */}
      <Folge ab={0.4}>
        <g transform={`translate(${ICON_X} ${STUFEN[0]})`}>
          <Schluessel />
          <Verboten r={58} />
        </g>
        <Etikett x={TEXT_X} y={STUFEN[0] - 6}>
          Insulin fehlt
        </Etikett>
        <Unterzeile x={TEXT_X} y={STUFEN[0] + 28}>
          vergessen, Pumpe, Infekt
        </Unterzeile>
      </Folge>
      <Pfeil d={`M${ICON_X} ${STUFEN[0] + 70} L${ICON_X} ${STUFEN[1] - 76}`} farbe={F.leise} breite={4} />

      {/* 2: Fett wird abgebaut */}
      <Folge ab={1.6}>
        <circle cx={ICON_X} cy={STUFEN[1]} r="60" fill={F.kupferHell} fillOpacity="0.5" stroke={F.linie} strokeWidth="4" />
        <circle cx={ICON_X - 18} cy={STUFEN[1] - 14} r="20" fill={F.creme} fillOpacity="0.7" />
        <circle cx={ICON_X + 16} cy={STUFEN[1] + 18} r="16" fill={F.creme} fillOpacity="0.7" />
        <Etikett x={TEXT_X} y={STUFEN[1] - 6}>
          Fett wird abgebaut
        </Etikett>
        <Unterzeile x={TEXT_X} y={STUFEN[1] + 28}>
          dabei entstehen Ketone
        </Unterzeile>
      </Folge>
      {KETONE_ZELLE.map(([x, y], i) => (
        <Folge key={`${x}-${y}`} ab={2.4 + i * 0.3} von={0}>
          <Keton x={x} y={y} />
        </Folge>
      ))}
      <Pfeil d={`M${ICON_X} ${STUFEN[1] + 70} L${ICON_X} ${STUFEN[2] - 62}`} farbe={F.leise} breite={4} />

      {/* 3: Blut wird sauer */}
      <Folge ab={3.4}>
        <rect x="56" y={STUFEN[2] - 40} width="208" height="80" fill={F.kupfer} fillOpacity="0.3" />
        <path d={`M56 ${STUFEN[2] - 40} L264 ${STUFEN[2] - 40} M56 ${STUFEN[2] + 40} L264 ${STUFEN[2] + 40}`} {...KONTUR} />
        {KETONE_BLUT.map(([x, y]) => (
          <Keton key={`${x}-${y}`} x={x} y={y} />
        ))}
        <Fluss d={`M60 ${STUFEN[2]} L260 ${STUFEN[2]}`} farbe={F.kupferHell} breite={6} dauer={1.6} ab={3.8} />
        <Etikett x={TEXT_X} y={STUFEN[2] - 6} farbe={F.kupferHell}>
          Blut wird sauer
        </Etikett>
        <Unterzeile x={TEXT_X} y={STUFEN[2] + 28}>
          Notfall: ins Krankenhaus
        </Unterzeile>
      </Folge>

      <Folge ab={4.6}>
        <Unterzeile x={360} y={668} anker="middle" farbe={F.linie}>
          Durst, Erbrechen, tiefes Atmen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
