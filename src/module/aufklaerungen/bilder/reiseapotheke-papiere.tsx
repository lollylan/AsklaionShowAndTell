import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Papiere für Medikamente auf Reisen: Medikationsplan, ärztliche Bescheinigung (Spritzen, Pens)
// und die beglaubigte Bescheinigung für Betäubungsmittel. Unten deren Weg im Schengen-Raum:
// die Praxis füllt aus, die Behörde beglaubigt, gültig höchstens 30 Tage. In Bewegung erscheinen
// die drei Stationen nacheinander.

const SPALTEN = [130, 360, 590];
const BLATT_Y = 130;

function Blatt({ x, stempel }: { x: number; stempel?: string }) {
  return (
    <g>
      <path d={`M${x - 66} ${BLATT_Y} L${x + 40} ${BLATT_Y} L${x + 66} ${BLATT_Y + 26} L${x + 66} ${BLATT_Y + 190} L${x - 66} ${BLATT_Y + 190} Z`} {...KONTUR} fill={F.creme} />
      <path d={`M${x + 40} ${BLATT_Y} L${x + 40} ${BLATT_Y + 26} L${x + 66} ${BLATT_Y + 26}`} {...KONTUR} />
      {[50, 78, 106].map((dy) => (
        <path key={dy} d={`M${x - 44} ${BLATT_Y + dy} L${x + 44} ${BLATT_Y + dy}`} stroke={F.petrolHell} strokeWidth="5" strokeLinecap="round" />
      ))}
      {stempel && (
        <g>
          <circle cx={x + 24} cy={BLATT_Y + 150} r="24" fill="none" stroke={stempel} strokeWidth="5" />
          <circle cx={x + 24} cy={BLATT_Y + 150} r="10" fill={stempel} />
        </g>
      )}
    </g>
  );
}

function Station({ x, children }: { x: number; children: React.ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={560} r="38" {...KONTUR} fill={F.petrol} />
      {children}
    </g>
  );
}

export default function ReiseapothekePapiere() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Drei Papiere für Medikamente auf Reisen: der Medikationsplan mit den Wirkstoffen, eine ärztliche Bescheinigung für Spritzen und Pens und die beglaubigte Bescheinigung für Betäubungsmittel. Im Schengen-Raum füllt die Praxis sie aus, die Gesundheitsbehörde beglaubigt sie, und sie gilt höchstens 30 Tage.">
      <Blatt x={a} />
      <Blatt x={b} stempel={F.petrolHell} />
      <Blatt x={c} stempel={F.kupfer} />
      {/* Spritze auf dem mittleren Blatt */}
      <g transform={`rotate(-35 ${b - 26} ${BLATT_Y + 150})`}>
        <rect x={b - 50} y={BLATT_Y + 143} width="40" height="14" rx="3" fill={F.petrolHell} stroke={F.petrolDunkel} strokeWidth="2" />
        <path d={`M${b - 10} ${BLATT_Y + 150} L${b + 6} ${BLATT_Y + 150} M${b - 50} ${BLATT_Y + 150} L${b - 60} ${BLATT_Y + 150} M${b - 60} ${BLATT_Y + 142} L${b - 60} ${BLATT_Y + 158}`} stroke={F.petrolDunkel} strokeWidth="3" strokeLinecap="round" />
      </g>

      <Unterzeile x={a} y={370} anker="middle" farbe={F.linie}>
        Medikationsplan
      </Unterzeile>
      <Unterzeile x={a} y={400} anker="middle">
        mit Wirkstoffen
      </Unterzeile>
      <Unterzeile x={b} y={370} anker="middle" farbe={F.linie}>
        Bescheinigung
      </Unterzeile>
      <Unterzeile x={b} y={400} anker="middle">
        Spritzen, Pens
      </Unterzeile>
      <Unterzeile x={c} y={370} anker="middle" farbe={F.kupferHell}>
        Betäubungsmittel
      </Unterzeile>
      <Unterzeile x={c} y={400} anker="middle">
        beglaubigt
      </Unterzeile>

      <path d="M60 446 L660 446" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={492} anker="middle" farbe={F.kupferHell}>
        Betäubungsmittel im Schengen-Raum
      </Etikett>

      <Pfeil d={`M${a + 56} 560 L${b - 56} 560`} farbe={F.leise} breite={4} />
      <Pfeil d={`M${b + 56} 560 L${c - 56} 560`} farbe={F.leise} breite={4} />
      <Fluss d={`M${a + 56} 560 L${b - 56} 560`} ab={0.8} />
      <Fluss d={`M${b + 56} 560 L${c - 56} 560`} ab={2} />

      <Folge ab={0.4}>
        <Station x={a}>
          {/* Stift */}
          <path d={`M${a - 16} 576 L${a + 12} 540 L${a + 22} 548 L${a - 6} 584 L${a - 20} 588 Z`} {...KONTUR} strokeWidth="3" fill={F.creme} />
        </Station>
        <Unterzeile x={a} y={636} anker="middle" farbe={F.linie}>
          Praxis füllt aus
        </Unterzeile>
      </Folge>
      <Folge ab={1.6}>
        <Station x={b}>
          {/* Stempel */}
          <rect x={b - 22} y={568} width="44" height="12" rx="3" fill={F.creme} />
          <path d={`M${b - 8} 568 L${b - 8} 552 Q${b - 14} 536 ${b} 534 Q${b + 14} 536 ${b + 8} 552 L${b + 8} 568 Z`} fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        </Station>
        <Unterzeile x={b} y={636} anker="middle" farbe={F.linie}>
          Behörde beglaubigt
        </Unterzeile>
      </Folge>
      <Folge ab={2.8}>
        <Station x={c}>
          {/* Kalenderblatt */}
          <rect x={c - 22} y={540} width="44" height="42" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <rect x={c - 22} y={540} width="44" height="13" rx="5" fill={F.kupfer} />
        </Station>
        <Unterzeile x={c} y={636} anker="middle" farbe={F.linie}>
          gilt höchstens
        </Unterzeile>
        <Etikett x={c} y={670} anker="middle" farbe={F.kupferHell}>
          30 Tage
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
