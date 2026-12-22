import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Die drei Merkmale des PCO-Syndroms als Liste mit Kästchen: Zwei von drei reichen für die
// Diagnose.

function Kasten({ y, haken }: { y: number; haken: boolean }) {
  return (
    <g>
      <rect x="600" y={y - 32} width="64" height="64" rx="12" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      {haken && (
        <path className="zeichnung__aufrecht" d={`M614 ${y} L628 ${y + 16} L652 ${y - 18}`} fill="none" stroke={F.kupferHell} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  );
}

export default function PcoSyndromMerkmale() {
  return (
    <Zeichnung titel="Drei Merkmale des PCO-Syndroms: zu viele männliche Hormone mit Behaarung, Akne oder Haarausfall; seltener oder fehlender Eisprung mit seltener Regel; viele kleine Eibläschen im Ultraschall. Zwei von drei reichen für die Diagnose">
      {/* 1: männliche Hormone – Haare auf der Haut */}
      <Folge ab={0.5}>
        <circle cx="120" cy="130" r="68" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <path d="M70 160 L170 160" {...KONTUR} />
        {[84, 104, 124, 144, 160].map((x, i) => (
          <path key={x} d={`M${x} 160 Q${x + 6} ${126 - (i % 2) * 14} ${x - 4} ${98 - (i % 2) * 10}`} fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        ))}
        <Etikett x={214} y={122}>
          Männliche Hormone
        </Etikett>
        <Unterzeile x={214} y={156}>
          Behaarung, Akne, Haarausfall
        </Unterzeile>
        <Kasten y={130} haken />
      </Folge>

      {/* 2: seltener Eisprung – Eizelle gestrichelt */}
      <Folge ab={1.3}>
        <circle cx="120" cy="320" r="68" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <circle cx="120" cy="320" r="32" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeDasharray="10 9" strokeLinecap="round" />
        <Etikett x={214} y={312}>
          Seltener Eisprung
        </Etikett>
        <Unterzeile x={214} y={346}>
          Regel selten oder gar nicht
        </Unterzeile>
        <Kasten y={320} haken />
      </Folge>

      {/* 3: viele Eibläschen */}
      <Folge ab={2.1}>
        <circle cx="120" cy="510" r="68" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <ellipse cx="120" cy="510" rx="52" ry="34" {...KONTUR} strokeWidth={3} fill={F.petrol} />
        {Array.from({ length: 9 }, (_, i) => {
          const w = (i / 9) * Math.PI * 2;
          return <circle key={i} cx={120 + Math.cos(w) * 38} cy={510 + Math.sin(w) * 21} r="7" fill={F.kupferHell} />;
        })}
        <Etikett x={214} y={502}>
          Viele Eibläschen
        </Etikett>
        <Unterzeile x={214} y={536}>
          im Ultraschall, oder AMH hoch
        </Unterzeile>
        <Kasten y={510} haken={false} />
      </Folge>

      <path d="M60 610 L660 610" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Folge ab={3}>
        <Etikett x={360} y={666} anker="middle" farbe={F.kupferHell}>
          Zwei von drei reichen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
