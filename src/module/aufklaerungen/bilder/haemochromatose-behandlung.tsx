import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Blutstropfen } from './after-leber-teile';

/** Ferritin-Kurve: acht Aderlässe senken den Wert stufenweise, danach bleibt er im Zielbereich. */
const STUFEN = Array.from({ length: 8 }, (_, i) => i);
const ANFANG = `M100 170 ${STUFEN.map((i) => `L${135 + i * 35} ${170 + i * 37} L${135 + i * 35} ${207 + i * 37}`).join(' ')}`;
const ERHALT = 'M380 466 L470 446 L470 472 L570 446 L570 472 L670 446';

/** Aderlass: Der Speicherwert Ferritin sinkt Schritt für Schritt in den Zielbereich und wird dort gehalten. */
export default function HaemochromatoseBehandlung() {
  return (
    <Zeichnung titel="Kurve des Eisenspeicherwerts Ferritin über die Zeit: Anfangs senkt jeder Aderlass, jede Woche oder alle zwei Wochen, den Wert eine Stufe tiefer, bis er im Zielbereich von etwa 50 bis 100 liegt. Danach halten einige Aderlässe im Jahr ihn dort. Je Aderlass wird etwa ein halber Liter Blut abgenommen">
      <Etikett x={40} y={60}>
        Aderlass leert die Eisenspeicher
      </Etikett>

      {/* Achsen */}
      <path d="M90 110 L90 530 L690 530" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Unterzeile x={104} y={128}>
        Ferritin
      </Unterzeile>

      {/* Zielbereich */}
      <rect x="92" y="436" width="596" height="46" fill={F.petrolHell} opacity="0.55" />
      <Unterzeile x={684} y={512} anker="end" farbe={F.linie}>
        Ziel: etwa 50 bis 100
      </Unterzeile>

      {/* Grenze zwischen den beiden Abschnitten */}
      <line x1="380" y1="120" x2="380" y2="528" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />

      <Wachsen d={ANFANG} farbe={F.kupferHell} breite={6} dauer={3.2} ab={0.5} />
      <Wachsen d={ERHALT} farbe={F.linie} breite={6} dauer={2.0} ab={3.9} />

      {/* ein Tropfen je Aderlass */}
      {STUFEN.map((i) => (
        <Folge key={i} ab={0.7 + i * 0.4}>
          <g transform={`translate(${158 + i * 35} ${180 + i * 37}) scale(0.5)`}>
            <Blutstropfen />
          </g>
        </Folge>
      ))}
      {[470, 570].map((x, i) => (
        <Folge key={x} ab={4.4 + i * 0.7}>
          <g transform={`translate(${x} 422) scale(0.5)`}>
            <Blutstropfen />
          </g>
        </Folge>
      ))}

      <Etikett x={235} y={576} anker="middle" farbe={F.kupferHell}>
        Anfangs
      </Etikett>
      <Unterzeile x={235} y={606} anker="middle">
        jede Woche oder alle zwei
      </Unterzeile>
      <Etikett x={535} y={576} anker="middle">
        Später
      </Etikett>
      <Unterzeile x={535} y={606} anker="middle">
        einige Male im Jahr
      </Unterzeile>

      <g transform="translate(176 684)">
        <Blutstropfen r={13} />
      </g>
      <Unterzeile x={204} y={690} farbe={F.linie}>
        je Aderlass etwa ein halber Liter Blut
      </Unterzeile>
    </Zeichnung>
  );
}
