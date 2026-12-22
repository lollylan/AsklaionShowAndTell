import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Provokationstest: Die Menge steigt in Stufen, nach jeder Stufe wird abgewartet und
// beobachtet. Nur unter Aufsicht, wo sofort geholfen werden kann.

const STUFEN = [
  { x: 110, hoch: 60 },
  { x: 250, hoch: 120 },
  { x: 390, hoch: 190 },
  { x: 530, hoch: 270 },
];
const BODEN = 520;

export default function AllergietestProvokation() {
  return (
    <Zeichnung
      spiegelbar
      titel="Provokationstest: Der verdächtige Stoff wird in kleinen, steigenden Mengen gegeben. Nach jeder Stufe wird abgewartet und beobachtet. Der Test findet nur unter Aufsicht statt, wo sofort geholfen werden kann."
    >
      <circle cx="120" cy="190" r="52" {...KONTUR} fill={F.petrolDunkel} />
      <path d="M120 190 L120 154 M120 190 L146 204" {...KONTUR} />
      <Etikett x={196} y={182}>
        Nach jeder Stufe
      </Etikett>
      <Unterzeile x={196} y={214}>
        warten, beobachten
      </Unterzeile>

      {STUFEN.map((s, i) => (
        <Folge key={s.x} ab={0.6 + i * 1.1}>
          <rect
            x={s.x - 50}
            y={BODEN - s.hoch}
            width="100"
            height={s.hoch}
            rx="8"
            {...KONTUR}
            fill={i === STUFEN.length - 1 ? F.kupfer : F.petrolHell}
          />
        </Folge>
      ))}
      <path d={`M50 ${BODEN} L630 ${BODEN}`} {...KONTUR} markerEnd="url(#pfeilspitze)" />

      <Etikett x={110} y={566} anker="middle">
        wenig
      </Etikett>
      <Etikett x={530} y={566} anker="middle">
        mehr
      </Etikett>
      <Unterzeile x={320} y={566} anker="middle">
        Menge steigt in Stufen
      </Unterzeile>

      <Etikett x={360} y={646} anker="middle" farbe={F.kupferHell}>
        Nur unter Aufsicht
      </Etikett>
      <Unterzeile x={360} y={678} anker="middle">
        Hilfe ist sofort da
      </Unterzeile>
    </Zeichnung>
  );
}
