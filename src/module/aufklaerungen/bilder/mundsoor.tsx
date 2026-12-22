import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Offener Mund von vorn mit weißen Belägen an Zunge, Wangen und Gaumen. Rechts unter der Lupe:
// Der Belag lässt sich mit dem Spatel abwischen, darunter ist die Schleimhaut rot und wund.

const BELAEGE: [number, number, number, number, number][] = [
  // cx, cy, rx, ry, ab
  [196, 420, 30, 20, 0.4],
  [262, 452, 26, 18, 0.7],
  [226, 500, 22, 14, 1.0],
  [108, 330, 14, 30, 1.3],
  [352, 322, 14, 28, 1.3],
  [290, 268, 26, 12, 1.6],
];

export default function Mundsoor() {
  return (
    <Zeichnung titel="Offener Mund mit weißen Belägen auf der Zunge, an den Wangen und am Gaumen. Rechts unter der Lupe: Der Belag lässt sich mit einem Spatel abwischen, darunter ist die Schleimhaut rot und wund.">
      {/* Lippen, Mundhöhle */}
      <ellipse cx="230" cy="356" rx="178" ry="212" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="230" cy="356" rx="146" ry="180" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      {/* Gaumen und Zäpfchen */}
      <path d="M120 250 Q230 150 340 250 Q230 300 120 250 Z" fill={F.petrolDunkel} />
      <path d="M230 268 Q218 300 230 312 Q242 300 230 268 Z" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
      {/* Obere Zähne */}
      {[-3, -2, -1, 0, 1, 2].map((i) => {
        const x = 230 + i * 34 + 2;
        const y = 196 + Math.abs(i + 0.5) * 7;
        return <rect key={i} x={x} y={y} width="30" height="36" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="3" />;
      })}
      {/* Zunge */}
      <path d="M126 470 C120 380 180 356 230 356 C280 356 340 380 334 470 C330 520 280 536 230 536 C180 536 130 520 126 470 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d="M230 380 L230 500" stroke={F.petrolDunkel} strokeWidth="4" strokeLinecap="round" />

      {BELAEGE.map(([cx, cy, rx, ry, ab]) => (
        <Folge key={`${cx}-${cy}`} ab={ab} von={0} dauer={0.6}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={F.creme} stroke={F.leise} strokeWidth="2" />
        </Folge>
      ))}

      {/* Lupe */}
      <Folge ab={2.2}>
        <path d="M224 412 L448 300 M224 432 L452 486" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
        <line x1="630" y1="476" x2="686" y2="540" stroke={F.linie} strokeWidth="18" strokeLinecap="round" />
        <defs>
          <clipPath id="mundsoor-lupe">
            <circle cx="556" cy="392" r="116" />
          </clipPath>
        </defs>
        <circle cx="556" cy="392" r="116" fill={F.petrol} />
        <g clipPath="url(#mundsoor-lupe)">
          <path d="M430 330 Q520 300 600 330 Q690 360 690 420 Q660 470 560 462 Q470 470 430 430 Z" fill={F.kupfer} />
          <path d="M420 320 Q480 300 520 322 Q548 380 520 440 Q470 476 420 440 Z" fill={F.creme} />
          <g className="mundsoor-spatel">
            <rect x="520" y="250" width="44" height="230" rx="14" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" transform="rotate(24 542 365)" />
          </g>
        </g>
        <circle cx="556" cy="392" r="116" fill="none" stroke={F.linie} strokeWidth="6" />
      </Folge>

      <Etikett x={40} y={72}>
        Weiße Beläge
      </Etikett>
      <Unterzeile x={40} y={104}>
        Zunge, Wangen, Gaumen
      </Unterzeile>

      <Folge ab={3.2}>
        <Etikett x={690} y={206} anker="end">
          abwischbar
        </Etikett>
        <Zeiger von={[600, 220]} nach={[470, 380]} />
        <Etikett x={690} y={610} anker="end" farbe={F.kupferHell}>
          darunter rot und wund
        </Etikett>
        <Zeiger von={[620, 584]} nach={[622, 420]} />
      </Folge>
    </Zeichnung>
  );
}
