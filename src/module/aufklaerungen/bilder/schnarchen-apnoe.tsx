import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Gleichmäßige Atemzüge ab x, je 60 breit. */
function zuege(x: number, y: number, anzahl: number) {
  let d = `M${x} ${y}`;
  for (let i = 0; i < anzahl; i++) d += ' q15 -44 30 0 q15 44 30 0';
  return d;
}

const Y_OBEN = 210;
const Y_UNTEN = 480;

/** Zwei Atemkurven: oben läuft die Atmung beim Schnarchen durch, unten setzt sie bei Schlafapnoe aus. */
export default function SchnarchenApnoe() {
  return (
    <Zeichnung titel="Zwei Atemkurven im Vergleich. Oben einfaches Schnarchen: Die Atemzüge folgen gleichmäßig aufeinander. Unten Schlafapnoe: Nach zwei Atemzügen wird die Kurve flach, die Atmung setzt aus. Darunter die Zeichen, bei denen der Schlaf gemessen werden sollte: Atempausen, Müdigkeit am Tag, Kopfschmerz am Morgen">
      <Etikett x={60} y={80}>
        Einfaches Schnarchen
      </Etikett>
      <Unterzeile x={60} y={112}>
        laut, aber die Atmung läuft durch
      </Unterzeile>
      <Wachsen d={zuege(60, Y_OBEN, 10)} dauer={3} ab={0.4} />

      <path d="M60 300 L660 300" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={60} y={360} farbe={F.kupferHell}>
        Schlafapnoe
      </Etikett>
      <Unterzeile x={60} y={392}>
        die Atmung setzt immer wieder aus
      </Unterzeile>
      <Wachsen d={zuege(60, Y_UNTEN, 2)} dauer={0.7} ab={3.6} />
      <Wachsen d={`M180 ${Y_UNTEN} L300 ${Y_UNTEN}`} farbe={F.kupfer} breite={10} dauer={1.2} ab={4.3} />
      <Wachsen d={zuege(300, Y_UNTEN, 2)} dauer={0.7} ab={5.5} />
      <Wachsen d={`M420 ${Y_UNTEN} L540 ${Y_UNTEN}`} farbe={F.kupfer} breite={10} dauer={1.2} ab={6.2} />
      <Wachsen d={zuege(540, Y_UNTEN, 2)} dauer={0.7} ab={7.4} />
      <Unterzeile x={240} y={522} anker="middle" farbe={F.kupferHell}>
        Atempause
      </Unterzeile>
      <Unterzeile x={480} y={522} anker="middle" farbe={F.kupferHell}>
        Atempause
      </Unterzeile>

      <Etikett x={60} y={606}>
        Abklären bei
      </Etikett>
      <Unterzeile x={60} y={640}>
        Atempausen · Müdigkeit am Tag
      </Unterzeile>
      <Unterzeile x={60} y={670}>
        Kopfschmerz am Morgen · Aufschrecken mit Luftnot
      </Unterzeile>
    </Zeichnung>
  );
}
