import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Schmerz im Tagesverlauf: Der entzündliche Rückenschmerz (Kupfer) ist nachts und morgens am
// stärksten und bessert sich mit Bewegung; der gewöhnliche Rückenschmerz (hell) nimmt mit der
// Belastung über den Tag zu und bessert sich in Ruhe. In Bewegung zeichnen sich beide Kurven.

const X0 = 90;
const X1 = 660;
const Y0 = 500; // Grundlinie
const ENTZ = `M${X0} 250 C170 190 230 180 280 220 C340 270 380 400 450 420 C520 440 600 400 ${X1} 330`;
const GEW = `M${X0} 450 C170 455 240 440 300 400 C380 345 450 290 520 270 C580 255 620 300 ${X1} 380`;

export default function MorbusBechterewSchmerz() {
  return (
    <Zeichnung titel="Schmerz über den Tag: Der entzündliche Rückenschmerz ist nachts und morgens am stärksten und wird durch Bewegung besser. Der gewöhnliche Rückenschmerz nimmt mit der Belastung am Tag zu und wird in Ruhe besser.">
      <Etikett x={60} y={70} farbe={F.kupferHell}>
        Entzündlicher Rückenschmerz
      </Etikett>
      <Unterzeile x={60} y={102}>
        nachts und morgens stark, Bewegung hilft
      </Unterzeile>

      {/* Achsen */}
      <path d={`M${X0} 150 L${X0} ${Y0} L${X1 + 10} ${Y0}`} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <Unterzeile x={X0 - 14} y={166} anker="end">
        stark
      </Unterzeile>
      <Unterzeile x={X0 - 14} y={Y0 - 4} anker="end">
        kaum
      </Unterzeile>

      {/* Nacht als dunkles Feld */}
      <rect x={X0 + 2} y={150} width="170" height={Y0 - 152} fill={F.tief} opacity="0.55" />
      <path d="M150 318 A26 26 0 1 0 186 354 A20 20 0 1 1 150 318 Z" fill={F.creme} />

      {[262, 450, 580].map((x) => (
        <path key={x} d={`M${x} ${Y0} L${x} ${Y0 + 10}`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      ))}

      <Wachsen d={GEW} farbe={F.leise} breite={6} dauer={3} ab={3.2} />
      <Wachsen d={ENTZ} farbe={F.kupfer} breite={8} dauer={3} ab={0.4} />

      <Unterzeile x={175} y={Y0 + 40} anker="middle">
        Nacht
      </Unterzeile>
      <Unterzeile x={300} y={Y0 + 40} anker="middle">
        Morgen
      </Unterzeile>
      <Unterzeile x={450} y={Y0 + 40} anker="middle">
        Mittag
      </Unterzeile>
      <Unterzeile x={600} y={Y0 + 40} anker="middle">
        Abend
      </Unterzeile>

      <path d="M60 630 L110 630" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
      <Unterzeile x={124} y={638} farbe={F.kupferHell}>
        entzündlich: morgens über 30 Minuten steif
      </Unterzeile>
      <path d="M60 674 L110 674" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      <Unterzeile x={124} y={682}>
        gewöhnlich: Belastung schmerzt, Ruhe hilft
      </Unterzeile>
    </Zeichnung>
  );
}
