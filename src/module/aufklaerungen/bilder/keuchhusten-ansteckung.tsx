import { Etikett, F, Fluss, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Bueste } from './keuchhusten-teile';

// Ansteckung über Tröpfchen und wie lange man ansteckend ist: ohne Antibiotikum etwa drei
// Wochen ab Beginn der Hustenanfälle, mit Antibiotikum noch etwa fünf Tage ab Behandlungsbeginn.
// In Bewegung wandern die Tröpfchen, danach wachsen die beiden Balken.

const LINKS = 70;
const TAG = 26.6; // Pixel je Tag: 21 Tage füllen die Breite

export default function KeuchhustenAnsteckung() {
  return (
    <Zeichnung titel="Keuchhusten wird über Tröpfchen beim Husten, Niesen und Sprechen übertragen. Zwei Balken vergleichen die Dauer der Ansteckung: ohne Antibiotikum etwa drei Wochen ab Beginn der Hustenanfälle, mit Antibiotikum noch etwa fünf Tage ab Beginn der Behandlung.">
      <Bueste x={150} y={150} g={0.9} />
      <Bueste x={570} y={150} g={0.9} farbe={F.petrol} />
      {/* Mund der hustenden Person */}
      <ellipse cx="178" cy="166" rx="8" ry="6" fill={F.kupfer} />
      <Pfeil d="M230 166 L470 166" farbe={F.leise} breite={4} />
      <Fluss d="M214 166 L500 166" farbe={F.kupferHell} breite={9} dauer={1.2} />
      {[
        [270, 140],
        [320, 196],
        [380, 134],
        [430, 190],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" fill={F.kupferHell} />
      ))}
      <Etikett x={360} y={70} anker="middle">
        Tröpfchen
      </Etikett>
      <Unterzeile x={360} y={102} anker="middle">
        Husten, Niesen, Sprechen
      </Unterzeile>

      <path d="M60 340 L660 340" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={LINKS} y={400}>
        Ohne Antibiotikum
      </Etikett>
      <Wachsen d={`M${LINKS} 432 L${LINKS + 21 * TAG} 432`} farbe={F.kupfer} breite={28} dauer={2.4} ab={0.8} kappe="butt" />
      <Unterzeile x={LINKS} y={482}>
        etwa 3 Wochen ansteckend, ab Beginn der Anfälle
      </Unterzeile>

      <Etikett x={LINKS} y={560} farbe={F.kupferHell}>
        Mit Antibiotikum
      </Etikett>
      <Wachsen d={`M${LINKS} 592 L${LINKS + 5 * TAG} 592`} farbe={F.kupferHell} breite={28} dauer={1} ab={3.4} kappe="butt" />
      <path d={`M${LINKS + 5 * TAG} 592 L${LINKS + 21 * TAG} 592`} stroke={F.leise} strokeWidth="2" strokeDasharray="4 8" strokeLinecap="round" />
      <Unterzeile x={LINKS} y={642}>
        noch etwa 5 Tage, ab Beginn der Behandlung
      </Unterzeile>
    </Zeichnung>
  );
}
