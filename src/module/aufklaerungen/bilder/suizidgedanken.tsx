import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Der eingeengte Blick in der Krise (oben, ein schmaler Kegel auf einen einzigen Punkt) und der
// wieder weite Blick mit Unterstützung (unten, drei Wege). In Bewegung öffnen sich unten die Wege
// nacheinander.

/** Kopf und Schultern von der Seite, Blick nach rechts; Mitte des Kopfes bei (x, y). */
function Mensch({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 46} ${y + 92} Q${x - 46} ${y + 40} ${x} ${y + 40} Q${x + 46} ${y + 40} ${x + 46} ${y + 92} Z`} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <circle cx={x} cy={y} r="32" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <circle cx={x + 14} cy={y - 4} r="4" fill={F.linie} />
    </g>
  );
}

const ZIELE: [number, string][] = [
  [450, 'Gespräch'],
  [540, 'Zeit'],
  [630, 'Behandlung'],
];

export default function Suizidgedanken() {
  return (
    <Zeichnung titel="Oben: In der Krise wird der Blick eng, ein Mensch sieht nur noch einen einzigen Ausweg. Unten: Mit Hilfe wird der Blick wieder weit, es zeigen sich mehrere Wege: Gespräch, Zeit und Behandlung.">
      <Etikett x={60} y={84} farbe={F.kupferHell}>
        In der Krise wird der Blick eng
      </Etikett>
      <Unterzeile x={60} y={116}>
        nur ein Ausweg scheint möglich
      </Unterzeile>
      <path d="M150 216 L612 204 L612 236 Z" fill={F.kupfer} opacity="0.45" />
      <circle cx="630" cy="220" r="16" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <Mensch x={110} y={220} />

      <path d="M60 352 L660 352" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={60} y={410}>
        Mit Hilfe wird er wieder weit
      </Etikett>
      <Folge ab={0.8} von={0} dauer={1.6}>
        <path d="M150 536 L452 434 L452 646 Z" fill={F.petrolHell} opacity="0.22" />
      </Folge>
      {ZIELE.map(([y, name], i) => (
        <g key={name}>
          <Wachsen d={`M150 536 L452 ${y}`} farbe={F.leise} breite={3} dauer={1.0} ab={1.6 + i * 0.9} />
          <Folge ab={2.4 + i * 0.9} von={0}>
            <circle cx="470" cy={y} r="16" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
            <Etikett x={502} y={y + 9}>
              {name}
            </Etikett>
          </Folge>
        </g>
      ))}
      <Mensch x={110} y={540} />
    </Zeichnung>
  );
}
