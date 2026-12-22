import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Vier Schritte untereinander: Einschreiben, Kontrollen, Ziele, bei Bedarf weiter zum Facharzt.

const SCHRITTE = [
  { titel: 'Einschreiben', zeile: 'Diagnose und Unterschrift' },
  { titel: 'Kontrollen', zeile: 'alle 3 oder 6 Monate' },
  { titel: 'Ziele', zeile: 'gemeinsam festlegen' },
  { titel: 'Bei Bedarf weiter', zeile: 'zum Beispiel zum Augenarzt' },
];

const X = 100;
const OBEN = 130;
const ABSTAND = 156;

export default function DmpAblauf() {
  const unten = OBEN + (SCHRITTE.length - 1) * ABSTAND;
  return (
    <Zeichnung titel="Ablauf im Behandlungsprogramm in vier Schritten: einschreiben mit gesicherter Diagnose und Unterschrift, Kontrollen alle drei oder sechs Monate, gemeinsam Ziele festlegen und bei Bedarf gezielt zum Facharzt, zum Beispiel zum Augenarzt.">
      <line x1={X} y1={OBEN} x2={X} y2={unten} stroke={F.petrolDunkel} strokeWidth="8" strokeLinecap="round" />
      <Wachsen d={`M${X} ${OBEN} L${X} ${unten}`} farbe={F.leise} breite={8} dauer={3.6} ab={0.3} />
      {SCHRITTE.map((s, i) => {
        const y = OBEN + i * ABSTAND;
        return (
          <Folge key={s.titel} ab={0.3 + i * 1.2}>
            <circle cx={X} cy={y} r="38" fill={i === 1 ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="4" />
            <text x={X} y={y + 12} textAnchor="middle" fontSize="34" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
            <Etikett x={X + 72} y={y - 2}>
              {s.titel}
            </Etikett>
            <Unterzeile x={X + 72} y={y + 30}>
              {s.zeile}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
