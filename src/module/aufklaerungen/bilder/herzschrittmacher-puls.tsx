import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Ein eigener Herzschlag in der EKG-Linie, Mitte bei x. */
function schlag(x: number, y: number) {
  return ` L${x - 34} ${y} Q${x - 26} ${y - 12} ${x - 18} ${y} L${x - 8} ${y} L${x - 4} ${y + 8} L${x + 2} ${y - 62} L${x + 8} ${y + 16} L${x + 12} ${y} L${x + 24} ${y} Q${x + 36} ${y - 20} ${x + 48} ${y}`;
}

/** Ein vom Schrittmacher ausgelöster Schlag: ohne Vorwelle, etwas breiter. */
function schrittmacherschlag(x: number, y: number) {
  return ` L${x - 4} ${y} L${x + 6} ${y - 56} L${x + 18} ${y + 20} L${x + 26} ${y} L${x + 34} ${y} Q${x + 46} ${y - 20} ${x + 58} ${y}`;
}

const OBEN = `M40 190${schlag(100, 190)}${schlag(330, 190)} L680 190`;
const UNTEN = `M40 520${schlag(100, 520)}${schrittmacherschlag(222, 520)}${schlag(330, 520)}${schrittmacherschlag(452, 520)}${schrittmacherschlag(572, 520)} L680 520`;

/** EKG-Streifen: oben zu langsamer Puls mit Pause, unten füllt der Schrittmacher die Lücken. */
export default function HerzschrittmacherPuls() {
  return (
    <Zeichnung titel="Zwei EKG-Streifen. Oben ohne Schrittmacher: Das Herz schlägt zu langsam, dann folgt eine lange Pause. Unten mit Schrittmacher: In jede Lücke setzt das Gerät einen Impuls, das Herz schlägt gleichmäßig">
      {/* ohne Schrittmacher */}
      <Etikett x={40} y={62}>
        Ohne Schrittmacher
      </Etikett>
      <Unterzeile x={40} y={94}>
        zu langsam, mit Pausen
      </Unterzeile>
      <rect x="30" y="112" width="660" height="130" rx="14" fill={F.tief} stroke={F.leise} strokeWidth="2" />
      <Wachsen d={OBEN} farbe={F.linie} breite={4} dauer={3} ab={0.4} />
      <Folge ab={3.2}>
        <path d="M400 214 L400 224 L660 224 L660 214" fill="none" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={530} y={282} anker="middle" farbe={F.kupferHell}>
          Pause
        </Etikett>
        <Unterzeile x={530} y={312} anker="middle">
          Schwindel, Ohnmacht
        </Unterzeile>
      </Folge>

      {/* mit Schrittmacher */}
      <Etikett x={40} y={392}>
        Mit Schrittmacher
      </Etikett>
      <Unterzeile x={40} y={424}>
        gleichmäßig
      </Unterzeile>
      <rect x="30" y="442" width="660" height="130" rx="14" fill={F.tief} stroke={F.leise} strokeWidth="2" />
      <Wachsen d={UNTEN} farbe={F.linie} breite={4} dauer={3} ab={4} />
      {[222, 452, 572].map((x, i) => (
        <Folge key={x} ab={4.8 + i * 0.8} von={0}>
          <line x1={x - 6} y1="462" x2={x - 6} y2="528" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
        </Folge>
      ))}

      <line x1="60" y1="606" x2="60" y2="650" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
      <Etikett x={82} y={626} farbe={F.kupferHell}>
        Impuls vom Schrittmacher
      </Etikett>
      <Unterzeile x={82} y={658}>
        nur wenn der eigene Schlag ausbleibt
      </Unterzeile>
    </Zeichnung>
  );
}
