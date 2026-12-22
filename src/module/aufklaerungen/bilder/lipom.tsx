import { Etikett, F, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch die Haut: Das Lipom liegt als weicher Knoten aus Fettgewebe in einer dünnen Hülle
// in der Unterhaut, über dem Muskel, und wölbt die Haut vor. In Bewegung lässt es sich sachte
// hin und her schieben (Klasse lipom-knoten, bewegung-haut-knoten.css).

const LAEPPCHEN: [number, number, number][] = [
  [290, 392, 30], [346, 372, 32], [404, 376, 30], [452, 396, 26],
  [316, 428, 26], [372, 420, 30], [426, 430, 24], [262, 414, 18],
];
const FETT: [number, number][] = [
  [80, 400], [130, 440], [176, 396], [560, 398], [612, 438], [650, 396], [566, 480], [636, 486],
];

export default function Lipom() {
  return (
    <Zeichnung titel="Schnitt durch die Haut: In der Unterhaut liegt ein Lipom, ein weicher Knoten aus Fettgewebe in einer dünnen Hülle. Er liegt über dem Muskel, wölbt die Haut vor und lässt sich hin und her schieben.">
      {/* Muskel */}
      <rect x="40" y="520" width="640" height="90" rx="10" fill={F.petrolHell} />
      {[538, 556, 574].map((y) => (
        <path key={y} d={`M56 ${y} L664 ${y}`} stroke={F.petrol} strokeWidth="3" strokeLinecap="round" />
      ))}
      {/* Unterhaut */}
      <rect x="40" y="340" width="640" height="182" fill={F.petrolDunkel} />
      {FETT.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="20" fill="none" stroke={F.petrol} strokeWidth="3" />
      ))}
      {/* Haut mit Vorwölbung */}
      <path
        d="M40 290 L190 290 C250 290 270 244 360 244 C450 244 470 290 530 290 L680 290 L680 344 L530 344 C470 344 450 300 360 300 C270 300 250 344 190 344 L40 344 Z"
        fill={F.petrol}
      />
      <path
        d="M40 270 L190 270 C250 270 270 224 360 224 C450 224 470 270 530 270 L680 270 L680 292 L530 292 C470 292 450 246 360 246 C270 246 250 292 190 292 L40 292 Z"
        fill={F.petrolHell}
      />
      <path d="M40 270 L190 270 C250 270 270 224 360 224 C450 224 470 270 530 270 L680 270" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />

      {/* Lipom */}
      <g className="lipom-knoten">
        <ellipse cx="360" cy="402" rx="140" ry="76" fill={F.kupferHell} stroke={F.linie} strokeWidth="5" />
        {LAEPPCHEN.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="none" stroke={F.kupfer} strokeWidth="3" />
        ))}
      </g>

      {/* Doppelpfeil: verschieblich */}
      <path d="M250 500 L470 500" stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerStart="url(#pfeilspitze)" markerEnd="url(#pfeilspitze)" />

      <Etikett x={360} y={110} anker="middle" farbe={F.kupferHell}>
        Lipom
      </Etikett>
      <Unterzeile x={360} y={142} anker="middle">
        Fettgewebe in einer dünnen Hülle
      </Unterzeile>
      <Zeiger von={[360, 156]} nach={[360, 350]} />

      <Unterzeile x={56} y={256}>
        Haut
      </Unterzeile>
      <Unterzeile x={56} y={500}>
        Unterhaut
      </Unterzeile>
      <Unterzeile x={664} y={600} anker="end" farbe={F.tief}>
        Muskel
      </Unterzeile>

      <Etikett x={360} y={656} anker="middle">
        Weich, verschieblich, schmerzlos
      </Etikett>
      <Unterzeile x={360} y={688} anker="middle">
        wächst sehr langsam
      </Unterzeile>
    </Zeichnung>
  );
}
