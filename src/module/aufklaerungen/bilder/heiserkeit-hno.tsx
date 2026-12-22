import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Verlauf der Heiserkeit über fünf Wochen: Meist klingt sie in ein bis zwei Wochen ab. Bleibt sie
// länger als drei Wochen (gestrichelt), wird der Kehlkopf gespiegelt. In Bewegung zeichnet sich
// die Kurve, dann erscheinen die Drei-Wochen-Marke, der gestrichelte Verlauf und der Spiegel.

const NULL_X = 110;
const NULL_Y = 500;
const WOCHE = 100;
const wx = (w: number) => NULL_X + w * WOCHE;

export default function HeiserkeitHno() {
  return (
    <Zeichnung titel="Kurve der Heiserkeit über fünf Wochen: Meist klingt sie nach ein bis zwei Wochen von selbst ab. Ein gestrichelter Verlauf bleibt bestehen: Hält die Heiserkeit länger als drei Wochen an, wird der Kehlkopf in der HNO-Praxis gespiegelt.">
      {/* Achsen */}
      <path d={`M${NULL_X} ${NULL_Y} L${NULL_X} 110`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <path d={`M${NULL_X} ${NULL_Y} L${wx(5.4)} ${NULL_Y}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      {[0, 1, 2, 3, 4, 5].map((w) => (
        <g key={w}>
          <path d={`M${wx(w)} ${NULL_Y} L${wx(w)} ${NULL_Y + 10}`} stroke={F.linie} strokeWidth="3" />
          <text x={wx(w)} y={NULL_Y + 38} textAnchor="middle" fontSize="22" fill={F.leise}>
            {w}
          </text>
        </g>
      ))}
      <Unterzeile x={wx(5.4)} y={NULL_Y + 70} anker="end">
        Wochen
      </Unterzeile>
      <Etikett x={NULL_X + 20} y={110}>
        Heiserkeit
      </Etikett>

      {/* Normaler Verlauf */}
      <Wachsen d={`M${wx(0)} 200 C${wx(0.8)} 205 ${wx(1)} 380 ${wx(1.6)} 450 C${wx(1.9)} 484 ${wx(2.2)} 490 ${wx(2.7)} 490`} farbe={F.kupfer} breite={8} dauer={3} />

      {/* Drei-Wochen-Marke */}
      <Folge ab={3} von={0}>
        <path d={`M${wx(3)} ${NULL_Y} L${wx(3)} 170`} stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={wx(3)} y={150} anker="middle" farbe={F.kupferHell}>
          3 Wochen
        </Etikett>
      </Folge>

      {/* Heiserkeit bleibt */}
      <Folge ab={3.8} von={0}>
        <path d={`M${wx(0.5)} 214 C${wx(1.5)} 236 ${wx(3)} 250 ${wx(5)} 256`} fill="none" stroke={F.kupferHell} strokeWidth="6" strokeDasharray="12 10" strokeLinecap="round" />
      </Folge>

      {/* Kehlkopfspiegel */}
      <Folge ab={4.6} von={0}>
        <path d={`M${wx(4.3) - 18} 372 L${wx(4.3) - 70} 448`} stroke={F.linie} strokeWidth="7" strokeLinecap="round" />
        <circle cx={wx(4.3)} cy="350" r="30" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d={`M${wx(4.3) - 14} 340 q10 -12 24 -8`} fill="none" stroke={F.creme} strokeWidth="4" strokeLinecap="round" />
      </Folge>

      {/* Legende */}
      <path d="M60 596 L104 596" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
      <Etikett x={122} y={605}>
        Meist nach 1 bis 2 Wochen besser
      </Etikett>
      <path d="M60 656 L104 656" stroke={F.kupferHell} strokeWidth="6" strokeDasharray="12 10" strokeLinecap="round" />
      <Etikett x={122} y={665} farbe={F.kupferHell}>
        Länger als 3 Wochen:
      </Etikett>
      <Unterzeile x={122} y={696}>
        Kehlkopf in der HNO-Praxis ansehen lassen
      </Unterzeile>
    </Zeichnung>
  );
}
