import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Verlauf des Keuchhustens in drei Phasen: erst wie eine Erkältung, dann wochenlang
// Hustenanfälle, dann langsames Abklingen. Darunter der Balken „ansteckend“: von Anfang an bis
// etwa drei Wochen nach Beginn der Anfälle. In Bewegung zeichnet sich die Kurve, dann der Balken.

const LINKS = 70;
const P2 = 190; // Beginn der Hustenanfälle
const P3 = 430; // Beginn des Abklingens
const RECHTS = 670;
const BODEN = 470;
const ANSTECKEND_BIS = 334; // etwa drei Wochen nach Beginn der Anfälle

export default function Keuchhusten() {
  return (
    <Zeichnung titel="Verlauf von Keuchhusten als Kurve: ein bis zwei Wochen wie eine Erkältung, dann vier bis sechs Wochen Hustenanfälle, danach klingt der Husten über sechs bis zehn Wochen ab. Ein Balken darunter zeigt: ansteckend von Anfang an bis etwa drei Wochen nach Beginn der Anfälle.">
      {/* Phasen */}
      <rect x={P2} y="150" width={P3 - P2} height={BODEN - 150} fill={F.petrol} opacity="0.55" />
      {[P2, P3].map((x) => (
        <path key={x} d={`M${x} 150 L${x} ${BODEN}`} stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      ))}
      <Etikett x={(LINKS + P2) / 2} y={70} anker="middle">
        1–2 Wo.
      </Etikett>
      <Unterzeile x={(LINKS + P2) / 2} y={102} anker="middle">
        wie erkältet
      </Unterzeile>
      <Etikett x={(P2 + P3) / 2} y={70} anker="middle" farbe={F.kupferHell}>
        4–6 Wochen
      </Etikett>
      <Unterzeile x={(P2 + P3) / 2} y={102} anker="middle">
        Hustenanfälle
      </Unterzeile>
      <Etikett x={(P3 + RECHTS) / 2} y={70} anker="middle">
        6–10 Wochen
      </Etikett>
      <Unterzeile x={(P3 + RECHTS) / 2} y={102} anker="middle">
        klingt langsam ab
      </Unterzeile>

      {/* Achsen */}
      <path d={`M${LINKS} ${BODEN} L${LINKS} 140`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <path d={`M${LINKS} ${BODEN} L${RECHTS + 14} ${BODEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <Unterzeile x={LINKS + 16} y={170}>
        Husten
      </Unterzeile>
      <Unterzeile x={RECHTS + 14} y={BODEN + 34} anker="end">
        Zeit
      </Unterzeile>

      {/* Hustenkurve */}
      <Wachsen
        d={`M${LINKS} ${BODEN - 20} C${LINKS + 70} ${BODEN - 30} ${P2 - 30} ${BODEN - 60} ${P2} ${BODEN - 90} C${P2 + 40} 250 ${P2 + 60} 200 ${P2 + 110} 196 S${P3 - 40} 200 ${P3} 232 C${P3 + 80} 300 ${RECHTS - 90} 420 ${RECHTS} ${BODEN - 24}`}
        farbe={F.kupfer}
        breite={8}
        dauer={4.5}
      />

      {/* Ansteckend */}
      <Wachsen d={`M${LINKS} 540 L${P2} 540`} farbe={F.kupfer} breite={26} dauer={1} ab={4.6} kappe="butt" />
      <Wachsen d={`M${P2} 540 L${ANSTECKEND_BIS} 540`} farbe={F.kupferHell} breite={26} dauer={1.2} ab={5.5} kappe="butt" />
      <Etikett x={LINKS} y={604} farbe={F.kupferHell}>
        ansteckend
      </Etikett>
      <Unterzeile x={LINKS} y={636}>
        am stärksten in den ersten Wochen,
      </Unterzeile>
      <Unterzeile x={LINKS} y={664}>
        bis etwa 3 Wochen nach Beginn der Anfälle
      </Unterzeile>
    </Zeichnung>
  );
}
