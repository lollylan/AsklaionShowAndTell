import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Teller } from './ced-teile';
import { Tube } from './haut-infekte-teile';

// Anwendung in drei Schritten (nach dem Essen, im Mund verteilen, lange behalten und schlucken);
// darunter die Dauer: auch nach dem Verschwinden der Beläge bis zum Ende weiternehmen.

const SPALTEN = [130, 360, 590];
const Y = 210;

export default function MundsoorBehandlung() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Behandlung des Mundsoors: Das Pilzmittel als Gel oder Lösung nach dem Essen in den Mund geben, möglichst lange im Mund behalten und dann schlucken. Die Behandlung dauert meist ein bis zwei Wochen und wird zu Ende geführt, auch wenn die Beläge schon früher verschwinden." spiegelbar>
      <Etikett x={360} y={62} anker="middle">
        Pilzmittel für den Mund
      </Etikett>

      <g transform={`translate(${a} ${Y}) scale(0.8)`}>
        <Teller />
      </g>
      <Folge ab={1.0}>
        <Pfeil d={`M${a + 92} ${Y} L${b - 96} ${Y}`} farbe={F.leise} breite={4} />
        <g transform={`translate(${b - 6} ${Y})`}>
          <Tube farbe={F.kupferHell} />
        </g>
      </Folge>
      <Folge ab={2.0}>
        <Pfeil d={`M${b + 98} ${Y} L${c - 84} ${Y}`} farbe={F.leise} breite={4} />
        <circle cx={c} cy={Y} r="62" {...KONTUR} fill={F.petrolDunkel} />
        <path d={`M${c} ${Y} L${c} ${Y - 40} M${c} ${Y} L${c + 28} ${Y + 14}`} {...KONTUR} strokeWidth="6" />
        <circle cx={c} cy={Y} r="6" fill={F.linie} />
      </Folge>

      <Etikett x={a} y={Y + 116} anker="middle">
        Nach dem Essen
      </Etikett>
      <Unterzeile x={a} y={Y + 146} anker="middle">
        mehrmals täglich
      </Unterzeile>
      <Etikett x={b} y={Y + 116} anker="middle" farbe={F.kupferHell}>
        Gel, Lösung
      </Etikett>
      <Unterzeile x={b} y={Y + 146} anker="middle">
        im Mund verteilen
      </Unterzeile>
      <Etikett x={c} y={Y + 116} anker="middle">
        Lange behalten
      </Etikett>
      <Unterzeile x={c} y={Y + 146} anker="middle">
        dann schlucken
      </Unterzeile>

      {/* Dauer */}
      <path d="M60 420 L660 420" stroke={F.leise} strokeWidth="2" strokeDasharray="5 8" />
      <Etikett x={360} y={476} anker="middle">
        1 bis 2 Wochen
      </Etikett>
      <path d="M93 540 L627 540" stroke={F.petrolDunkel} strokeWidth="30" strokeLinecap="round" />
      <Wachsen d="M93 540 L627 540" farbe={F.kupfer} breite={22} dauer={3.2} ab={2.8} />
      <g className="zeichnung__aufrecht">
        <circle cx="380" cy="540" r="19" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M371 540 L378 548 L390 532" fill="none" stroke={F.petrol} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Unterzeile x={380} y={598} anker="middle">
        Beläge weg
      </Unterzeile>
      <Etikett x={360} y={658} anker="middle" farbe={F.kupferHell}>
        Trotzdem zu Ende nehmen
      </Etikett>
    </Zeichnung>
  );
}
