import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Zwei Wege: oben das Abwarten mit Kontrollen (die Entzündung klingt oft von selbst ab),
// unten Kortison, dessen Dosis in Stufen gesenkt wird.

const KONTROLLEN = [150, 250, 350, 470, 590];
/** Höhe der Kortison-Stufen, von links (Beginn) nach rechts. */
const STUFEN = [150, 120, 92, 66, 44, 26];

export default function SarkoidoseBehandlung() {
  return (
    <Zeichnung titel="Oben eine Kurve, die mit der Zeit abfällt: Die Entzündung klingt oft von selbst ab, dazu regelmäßige Kontrollen. Unten Säulen, die von links nach rechts niedriger werden: Wenn Kortison nötig ist, wird die Dosis schrittweise gesenkt und nie plötzlich abgesetzt">
      <Etikett x={56} y={66}>
        Oft heilt sie von selbst
      </Etikett>
      {/* Zeitachse und abklingende Entzündung */}
      <path d="M70 110 L70 270 L660 270" {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Wachsen d="M76 128 C200 132 300 190 400 232 C480 258 560 264 650 266" farbe={F.kupferHell} breite={6} dauer={3} ab={0.6} />
      {KONTROLLEN.map((x, i) => (
        <Folge key={x} ab={1 + i * 0.5}>
          <circle cx={x} cy={270} r="10" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        </Folge>
      ))}
      <Unterzeile x={70} y={316}>
        Kontrollen, am Anfang alle 3 bis 6 Monate
      </Unterzeile>

      <path d="M56 366 L664 366" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />

      <Etikett x={56} y={420} farbe={F.kupferHell}>
        Wenn nötig: Kortison
      </Etikett>
      {STUFEN.map((h, i) => (
        <Folge key={h} ab={4 + i * 0.5}>
          <rect x={76 + i * 96} y={620 - h} width="76" height={h} rx="6" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        </Folge>
      ))}
      <path d="M60 620 L664 620" {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Unterzeile x={70} y={664}>
        Dosis schrittweise senken, nie plötzlich absetzen
      </Unterzeile>
    </Zeichnung>
  );
}
