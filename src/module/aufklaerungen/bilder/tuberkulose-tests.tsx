import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Die drei Untersuchungen: Bluttest (Kontakt gehabt?), Röntgen (krank?), Auswurf (welche Bakterien?).
// Darunter die Zeitachse: Der Bluttest schlägt erst sechs bis acht Wochen nach der Ansteckung an.
// In Bewegung zeichnet sich die Zeitachse, dann erscheint der Endpunkt.

const A = 130;
const B = 360;
const C = 590;

export default function TuberkuloseTests() {
  return (
    <Zeichnung titel="Drei Untersuchungen bei Tuberkulose: Der Bluttest zeigt, ob man Kontakt mit den Bakterien hatte. Das Röntgenbild zeigt, ob die Lunge erkrankt ist. Im Auswurf werden die Bakterien gesucht. Der Bluttest schlägt erst sechs bis acht Wochen nach der Ansteckung an.">
      {/* Blutröhrchen */}
      <rect x={A - 26} y="110" width="52" height="34" rx="6" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
      <path d={`M${A - 20} 144 L${A - 20} 270 A20 20 0 0 0 ${A + 20} 270 L${A + 20} 144 Z`} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${A - 16} 200 L${A - 16} 270 A16 16 0 0 0 ${A + 16} 270 L${A + 16} 200 Z`} fill={F.kupfer} />

      {/* Röntgenbild */}
      <rect x={B - 82} y="100" width="164" height="196" rx="8" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      <path d={`M${B - 10} 136 C${B - 44} 136 ${B - 62} 190 ${B - 62} 262 C${B - 40} 274 ${B - 20} 268 ${B - 10} 256 Z`} fill={F.leise} opacity="0.8" />
      <path d={`M${B + 10} 136 C${B + 44} 136 ${B + 62} 190 ${B + 62} 262 C${B + 40} 274 ${B + 20} 268 ${B + 10} 256 Z`} fill={F.leise} opacity="0.8" />
      <circle cx={B + 32} cy="176" r="15" fill={F.kupfer} />

      {/* Becher für den Auswurf */}
      <rect x={C - 58} y="150" width="116" height="26" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d={`M${C - 48} 176 L${C - 38} 290 L${C + 38} 290 L${C + 48} 176 Z`} {...KONTUR} fill={F.petrolDunkel} />
      <path d={`M${C - 41} 250 L${C - 38} 288 L${C + 38} 288 L${C + 41} 250 Z`} fill={F.kupferHell} />

      <Etikett x={A} y={348} anker="middle">
        Bluttest
      </Etikett>
      <Unterzeile x={A} y={380} anker="middle">
        Kontakt gehabt?
      </Unterzeile>
      <Etikett x={B} y={348} anker="middle">
        Röntgen
      </Etikett>
      <Unterzeile x={B} y={380} anker="middle">
        Lunge erkrankt?
      </Unterzeile>
      <Etikett x={C} y={348} anker="middle">
        Auswurf
      </Etikett>
      <Unterzeile x={C} y={380} anker="middle">
        Bakterien da?
      </Unterzeile>

      <path d="M60 440 L660 440" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* Zeitachse */}
      <path d="M100 580 L600 580" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <Wachsen d="M100 580 L560 580" farbe={F.kupfer} breite={10} dauer={3} ab={0.4} />
      <circle cx="100" cy="580" r="12" fill={F.kupfer} />
      <Folge ab={3.2} von={0.15}>
        <circle cx="560" cy="580" r="14" fill={F.linie} />
      </Folge>
      <Etikett x={330} y={548} anker="middle" farbe={F.kupferHell}>
        6 bis 8 Wochen
      </Etikett>
      <Unterzeile x={100} y={630} anker="middle">
        Ansteckung
      </Unterzeile>
      <Unterzeile x={560} y={630} anker="middle">
        Test schlägt an
      </Unterzeile>
    </Zeichnung>
  );
}
