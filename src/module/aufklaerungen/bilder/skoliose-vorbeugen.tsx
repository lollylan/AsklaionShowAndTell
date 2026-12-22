import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Vorbeugetest von hinten gesehen: Der Mensch beugt sich nach vorn, man blickt über den Rücken.
// Links ist der Rücken auf beiden Seiten gleich hoch, rechts wölbt sich eine Seite vor
// (Rippenbuckel, Kupfer). In Bewegung erscheint die waagerechte Hilfslinie, dann der Buckel.

const BODEN = 600;

function Gebeugt({ x, buckel = false }: { x: number; buckel?: boolean }) {
  const ruecken = buckel
    ? `M${x - 110} 330 C${x - 108} 262 ${x - 50} 232 ${x} 236 C${x + 30} 200 ${x + 112} 196 ${x + 110} 330 Z`
    : `M${x - 110} 330 C${x - 108} 240 ${x - 40} 226 ${x} 232 C${x + 40} 226 ${x + 108} 240 ${x + 110} 330 Z`;
  return (
    <g>
      {/* Beine */}
      {[-46, 46].map((d) => (
        <g key={d}>
          <path d={`M${x + d} 330 L${x + d} ${BODEN - 16}`} stroke={F.linie} strokeWidth="60" strokeLinecap="round" />
          <path d={`M${x + d} 330 L${x + d} ${BODEN - 16}`} stroke={F.petrol} strokeWidth="52" strokeLinecap="round" />
        </g>
      ))}
      {/* Arme hängen */}
      {[-132, 132].map((d) => (
        <g key={d}>
          <path d={`M${x + d * 0.8} 300 L${x + d} 470`} stroke={F.linie} strokeWidth="34" strokeLinecap="round" />
          <path d={`M${x + d * 0.8} 300 L${x + d} 470`} stroke={F.petrolDunkel} strokeWidth="26" strokeLinecap="round" />
        </g>
      ))}
      {/* Gesäß und Rücken */}
      <rect x={x - 110} y={300} width="220" height="90" rx="40" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d={ruecken} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {buckel && (
        <Folge ab={2} von={0}>
          <path d={`M${x + 4} 240 C${x + 34} 206 ${x + 104} 204 ${x + 106} 300 C${x + 70} 262 ${x + 36} 250 ${x + 4} 240 Z`} fill={F.kupfer} opacity="0.9" />
        </Folge>
      )}
      {/* Wirbelsäule */}
      <path d={`M${x} 238 L${x} 322`} stroke={F.linie} strokeWidth="5" strokeLinecap="round" strokeDasharray="10 8" />
      <path d={`M${x - 150} ${BODEN + 16} L${x + 150} ${BODEN + 16}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export default function SkolioseVorbeugen() {
  return (
    <Zeichnung titel="Der Vorbeugetest von hinten gesehen. Links ist der Rücken beim Vorbeugen auf beiden Seiten gleich hoch. Rechts wölbt sich bei Skoliose eine Seite vor, der Rippenbuckel.">
      <Etikett x={360} y={64} anker="middle">
        Vorbeugen und von hinten schauen
      </Etikett>
      <Unterzeile x={360} y={96} anker="middle">
        Arme locker hängen lassen
      </Unterzeile>

      <Gebeugt x={185} />
      <Gebeugt x={535} buckel />

      <Folge ab={0.8} von={0}>
        <path d="M55 222 L315 222" stroke={F.leise} strokeWidth="3" strokeDasharray="10 8" strokeLinecap="round" />
        <path d="M405 222 L665 222" stroke={F.leise} strokeWidth="3" strokeDasharray="10 8" strokeLinecap="round" />
      </Folge>

      <Etikett x={185} y={668} anker="middle">
        Beide Seiten gleich
      </Etikett>
      <Etikett x={535} y={668} anker="middle" farbe={F.kupferHell}>
        Rippenbuckel
      </Etikett>
      <Unterzeile x={535} y={698} anker="middle">
        eine Seite steht höher
      </Unterzeile>
      <Zeiger von={[640, 160]} nach={[600, 226]} />
      <Unterzeile x={640} y={150} anker="middle" farbe={F.kupferHell}>
        höher
      </Unterzeile>
    </Zeichnung>
  );
}
