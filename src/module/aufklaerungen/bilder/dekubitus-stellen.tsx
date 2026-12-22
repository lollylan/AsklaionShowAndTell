import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Gefährdete Stellen: oben eine Person in Rückenlage mit den Druckpunkten über den Knochen
// (Hinterkopf, Schulterblatt, Ellenbogen, Steißbein, Ferse), unten im Sitzen (Sitzbeine, Steiß).
// In Bewegung erscheinen die Druckpunkte nacheinander von Kopf bis Fuß.

const KOERPER = { fill: F.petrol, stroke: F.linie, strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const LIEGE = 262; // Oberkante der Matratze

const PUNKTE: [number, string, number][] = [
  [96, 'Hinterkopf', 400],
  [196, 'Schulter', 350],
  [292, 'Ellenbogen', 400],
  [386, 'Steiß', 350],
  [640, 'Ferse', 350],
];

function Punkt({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r="13" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="4" />;
}

export default function DekubitusStellen() {
  return (
    <Zeichnung titel="Gefährdete Stellen für ein Druckgeschwür. Oben im Liegen auf dem Rücken: Hinterkopf, Schulterblatt, Ellenbogen, Steißbein und Fersen. Unten im Sitzen: Sitzbeine und Steiß.">
      <Etikett x={50} y={66}>
        Im Liegen
      </Etikett>

      {/* Matratze und Kissen */}
      <rect x="40" y={LIEGE} width="640" height="34" rx="10" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <rect x="52" y={LIEGE - 22} width="100" height="24" rx="12" fill={F.petrolHell} />

      {/* Person in Rückenlage, Kopf links */}
      <path d={`M400 ${LIEGE - 62} L590 ${LIEGE - 50} L622 ${LIEGE - 46} L622 ${LIEGE - 88} Q640 ${LIEGE - 96} 650 ${LIEGE - 80} L652 ${LIEGE - 6} L400 ${LIEGE - 4} Z`} {...KOERPER} />
      <rect x="160" y={LIEGE - 74} width="250" height="70" rx="30" {...KOERPER} />
      <path d={`M196 ${LIEGE - 40} L288 ${LIEGE - 16} L360 ${LIEGE - 36}`} fill="none" stroke={F.linie} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M196 ${LIEGE - 40} L288 ${LIEGE - 16} L360 ${LIEGE - 36}`} fill="none" stroke={F.petrolHell} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="136" y={LIEGE - 52} width="34" height="26" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <circle cx="106" cy={LIEGE - 54} r="36" {...KOERPER} />

      {PUNKTE.map(([x, name, y], i) => (
        <g key={name}>
          <Folge ab={0.6 + i * 0.6} von={0}>
            <Punkt x={x} y={LIEGE - 4} />
          </Folge>
          <Zeiger von={[x, y - 26]} nach={[x, LIEGE + 22]} />
          <Etikett x={i === 0 ? 50 : i === 2 ? 280 : i === 4 ? 670 : x} y={y} anker={i === 4 ? 'end' : i === 0 || i === 2 ? 'start' : 'middle'}>
            {name}
          </Etikett>
        </g>
      ))}

      <path d="M50 440 L670 440" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={400} y={506}>
        Im Sitzen
      </Etikett>

      {/* Stuhl und sitzende Person */}
      <path d="M150 470 L150 690 M150 628 L176 628 M150 674 L290 674 M290 674 L290 690" fill="none" stroke={F.leise} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M176 620 L330 620 Q356 620 356 646 L356 690 L310 690 L310 660 L176 660 Z" {...KOERPER} />
      <rect x="166" y="520" width="66" height="140" rx="30" {...KOERPER} />
      <circle cx="204" cy="486" r="32" {...KOERPER} />
      <Folge ab={3.8} von={0}>
        <Punkt x={206} y={624} />
      </Folge>
      <Etikett x={400} y={590} farbe={F.kupferHell}>
        Sitzbeine, Steiß
      </Etikett>
      <Unterzeile x={400} y={624}>
        Gewicht oft verlagern
      </Unterzeile>
      <Zeiger von={[390, 584]} nach={[222, 622]} />
    </Zeichnung>
  );
}
