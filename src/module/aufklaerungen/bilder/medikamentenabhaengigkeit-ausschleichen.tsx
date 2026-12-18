import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const TREPPE = 'M120 180 H194 V240 H268 V300 H342 V360 H416 V420 H490 V480 H564 V540 H640';

/** Dosis über die Zeit: in kleinen Stufen über Wochen bis Monate ausschleichen – nie plötzlich auf null. */
export default function MedikamentenabhaengigkeitAusschleichen() {
  return (
    <Zeichnung
      spiegelbar
      titel="Dosis über die Zeit: Eine Treppe führt in kleinen Stufen über Wochen bis Monate nach unten, so wird langsam ausgeschlichen. Eine gestrichelte kupferne Linie fällt gleich am Anfang senkrecht auf null: nie plötzlich absetzen, Krampfanfälle möglich"
    >
      <path d="M100 110 L100 560 L660 560" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Unterzeile x={116} y={120}>
        Dosis
      </Unterzeile>
      <Unterzeile x={660} y={600} anker="end">
        Wochen bis Monate
      </Unterzeile>

      <Folge ab={0.4}>
        <path d="M120 180 H150 V552" fill="none" stroke={F.kupfer} strokeWidth="6" strokeDasharray="14 10" strokeLinecap="round" />
        <Etikett x={172} y={500} farbe={F.kupferHell}>
          nie plötzlich
        </Etikett>
        <Unterzeile x={172} y={532}>
          Krampfanfälle möglich
        </Unterzeile>
      </Folge>

      <Wachsen d={TREPPE} farbe={F.petrolHell} breite={9} dauer={4.5} ab={1.4} />
      <Folge ab={4.6}>
        <Etikett x={640} y={240} anker="end">
          langsam ausschleichen
        </Etikett>
        <Unterzeile x={640} y={274} anker="end">
          in kleinen Schritten
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
