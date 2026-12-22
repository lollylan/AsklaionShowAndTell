import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Die Zeit nach der Sepsis: oben eine Kurve der Kraft (Einbruch, dann langsame Erholung über
// Monate), unten die drei häufigsten Folgen. In Bewegung zeichnet sich die Kurve, danach
// erscheinen die Folgen.

const KURVE = 'M80 140 L190 140 C215 140 215 330 245 330 C340 330 430 200 650 170';
const SPALTEN = [130, 360, 590];
const IY = 510;

export default function SepsisDanach() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Kurve der Kraft über die Zeit: Mit der Sepsis bricht sie ein und erholt sich danach langsam über Monate. Häufige Folgen sind Erschöpfung und schwache Muskeln, Probleme mit Gedächtnis und Konzentration sowie schlechter Schlaf und Ängste.">
      {/* Achsen */}
      <path d="M80 80 L80 370 L660 370" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M80 140 L650 140" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
      <Wachsen d={KURVE} farbe={F.kupferHell} breite={7} dauer={3.4} ab={0.3} />
      <circle cx="245" cy="330" r="10" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />

      <Unterzeile x={96} y={112}>
        Kraft vorher
      </Unterzeile>
      <Etikett x={245} y={412} anker="middle" farbe={F.kupferHell}>
        Sepsis
      </Etikett>
      <Etikett x={640} y={346} anker="end">
        Erholung über Monate
      </Etikett>
      <Unterzeile x={640} y={412} anker="end">
        Zeit
      </Unterzeile>

      <Folge ab={3.2}>
        {/* Fast leere Batterie */}
        <rect x={a - 46} y={IY - 26} width="84" height="52" rx="8" {...KONTUR} fill={F.petrolDunkel} />
        <rect x={a + 40} y={IY - 10} width="10" height="20" rx="3" fill={F.linie} />
        <rect x={a - 38} y={IY - 18} width="20" height="36" rx="4" fill={F.kupfer} />
      </Folge>
      <Folge ab={3.9}>
        {/* Kopf mit Gedankenpunkten */}
        <circle cx={b} cy={IY} r="36" {...KONTUR} fill={F.petrol} />
        <circle cx={b - 16} cy={IY} r="5" fill={F.kupferHell} />
        <circle cx={b} cy={IY} r="5" fill={F.kupferHell} />
        <circle cx={b + 16} cy={IY} r="5" fill={F.kupferHell} />
      </Folge>
      <Folge ab={4.6}>
        {/* Mond */}
        <path d={`M${c + 14} ${IY - 36} A38 38 0 1 0 ${c + 34} ${IY + 20} A30 30 0 0 1 ${c + 14} ${IY - 36} Z`} {...KONTUR} fill={F.kupferHell} />
      </Folge>

      <Etikett x={a} y={594} anker="middle">
        Erschöpfung
      </Etikett>
      <Unterzeile x={a} y={626} anker="middle">
        schwache Muskeln
      </Unterzeile>
      <Etikett x={b} y={594} anker="middle">
        Gedächtnis
      </Etikett>
      <Unterzeile x={b} y={626} anker="middle">
        Konzentration
      </Unterzeile>
      <Etikett x={c} y={594} anker="middle">
        Schlaf, Ängste
      </Etikett>
      <Unterzeile x={c} y={626} anker="middle">
        Albträume
      </Unterzeile>
    </Zeichnung>
  );
}
