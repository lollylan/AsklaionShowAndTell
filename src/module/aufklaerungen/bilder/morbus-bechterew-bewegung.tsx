import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Zwei Menschen von der Seite: links aufrecht (mit täglicher Bewegung), rechts mit rund
// gewordenem, steifem Rücken (ohne Bewegung). Die Wirbelsäule ist als Linie eingezeichnet.

function Figur({ x, rund = false }: { x: number; rund?: boolean }) {
  const farbe = rund ? F.kupfer : F.petrolHell;
  // Wirbelsäule vom Becken (unten) zum Kopf (oben)
  const ruecken = rund
    ? `M${x} 430 C${x - 34} 360 ${x - 40} 280 ${x + 6} 220 C${x + 26} 196 ${x + 44} 184 ${x + 62} 176`
    : `M${x} 430 C${x - 10} 370 ${x + 12} 310 ${x + 2} 250 C${x - 4} 216 ${x} 196 ${x + 4} 176`;
  const kopf: [number, number] = rund ? [x + 92, 150] : [x + 8, 132];
  const schulter: [number, number] = rund ? [x + 14, 232] : [x + 2, 232];
  return (
    <g>
      {/* Beine */}
      <path d={`M${x} 430 L${x + 6} 540 L${x} 640 L${x + 40} 640`} fill="none" stroke={F.linie} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x} 430 L${x + 6} 540 L${x} 640 L${x + 40} 640`} fill="none" stroke={F.petrol} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      {/* Rumpf */}
      <path d={ruecken} fill="none" stroke={F.linie} strokeWidth="70" strokeLinecap="round" />
      <path d={ruecken} fill="none" stroke={F.petrol} strokeWidth="62" strokeLinecap="round" />
      {/* Arm */}
      <path d={`M${schulter[0]} ${schulter[1]} L${schulter[0] + (rund ? 30 : 6)} ${schulter[1] + 110} L${schulter[0] + (rund ? 52 : 22)} ${schulter[1] + 200}`} fill="none" stroke={F.linie} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${schulter[0]} ${schulter[1]} L${schulter[0] + (rund ? 30 : 6)} ${schulter[1] + 110} L${schulter[0] + (rund ? 52 : 22)} ${schulter[1] + 200}`} fill="none" stroke={F.petrolDunkel} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      {/* Kopf */}
      <circle cx={kopf[0]} cy={kopf[1]} r="40" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {/* Wirbelsäule */}
      <path d={ruecken} fill="none" stroke={farbe} strokeWidth="10" strokeLinecap="round" strokeDasharray="16 9" transform="translate(-16 0)" />
    </g>
  );
}

export default function MorbusBechterewBewegung() {
  return (
    <Zeichnung titel="Zwei Menschen von der Seite. Links: Mit täglicher Bewegung bleibt der Rücken aufrecht und beweglich. Rechts: Ohne Bewegung wird der Rücken über die Jahre rund und steif.">
      <Etikett x={180} y={60} anker="middle">
        Mit Bewegung
      </Etikett>
      <Unterzeile x={180} y={690} anker="middle">
        aufrecht und beweglich
      </Unterzeile>
      <Figur x={170} />

      <path d="M360 110 L360 660" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={540} y={60} anker="middle" farbe={F.kupferHell}>
        Ohne Bewegung
      </Etikett>
      <Unterzeile x={540} y={690} anker="middle">
        rund und steif
      </Unterzeile>
      <Folge ab={1.4} von={0.2} dauer={1.6}>
        <Figur x={500} rund />
      </Folge>
    </Zeichnung>
  );
}
