import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

/** Gefäßstiel: zwei Stränge, gerade nebeneinander oder umeinander gedreht. */
function Stiel({ x, gedreht }: { x: number; gedreht: boolean }) {
  const a = gedreht
    ? `M${x} 150 C${x - 26} 180 ${x + 26} 200 ${x} 230 C${x - 26} 260 ${x + 26} 280 ${x} 310`
    : `M${x - 10} 150 L${x - 10} 310`;
  const b = gedreht
    ? `M${x} 150 C${x + 26} 180 ${x - 26} 200 ${x} 230 C${x + 26} 260 ${x - 26} 280 ${x} 310`
    : `M${x + 10} 150 L${x + 10} 310`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={a} stroke={F.linie} strokeWidth="14" />
      <path d={a} stroke={gedreht ? F.kupferHell : F.petrolHell} strokeWidth="8" />
      <path d={b} stroke={F.linie} strokeWidth="14" />
      <path d={b} stroke={gedreht ? F.kupferHell : F.petrolHell} strokeWidth="8" />
    </g>
  );
}

/** Links ein Eierstock mit Zyste am freien Gefäßstiel, rechts um den Stiel gedreht und gestaut. */
export default function EierstockzysteStieldrehung() {
  return (
    <Zeichnung titel="Links hängt ein Eierstock mit großer Zyste an seinem Stiel mit den Blutgefäßen, das Blut fließt frei. Rechts hat sich der Eierstock um den Stiel gedreht: die Gefäße sind abgedrückt, der Eierstock ist gestaut und dunkelrot, es entstehen heftige Schmerzen">
      <rect x="40" y="120" width="300" height="30" rx="10" fill={F.petrolDunkel} />
      <rect x="380" y="120" width="300" height="30" rx="10" fill={F.petrolDunkel} />

      <Stiel x={190} gedreht={false} />
      <circle cx="190" cy="390" r="92" fill={F.leise} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="190" cy="318" rx="52" ry="28" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <Etikett x={190} y={560} anker="middle">
        normal
      </Etikett>
      <Unterzeile x={190} y={594} anker="middle">
        Blut fließt frei
      </Unterzeile>

      <Folge ab={1}>
        <Stiel x={530} gedreht />
        <g className="eierstockzyste-stieldrehung-dreh">
          <circle cx="530" cy="390" r="92" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
          <ellipse cx="530" cy="318" rx="52" ry="28" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        </g>
        <g className="eierstockzyste-stieldrehung-schmerz" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round">
          <path d="M646 330 L680 310" />
          <path d="M652 392 L690 392" />
          <path d="M646 454 L680 474" />
        </g>
        <Etikett x={530} y={560} anker="middle" farbe={F.kupferHell}>
          Stieldrehung
        </Etikett>
        <Unterzeile x={530} y={594} anker="middle">
          Gefäße abgedrückt
        </Unterzeile>
        <Etikett x={360} y={666} anker="middle">
          Notfall: sofort in die Klinik
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
