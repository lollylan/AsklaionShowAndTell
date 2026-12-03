import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Verlauf des Juckreizes nach der Behandlung: Er klingt über zwei bis vier Wochen ab, obwohl die
// Milben schon tot sind. Wird er nach vier Wochen wieder stärker (gestrichelt), bitte kommen.
// In Bewegung zeichnet sich die Kurve, danach erscheint der Warnast.

const NULL_X = 110;
const NULL_Y = 560;
const WOCHE = 90;
const wx = (w: number) => NULL_X + w * WOCHE;

export default function KraetzeJuckreiz() {
  return (
    <Zeichnung titel="Kurve des Juckreizes über sechs Wochen nach der Behandlung: Er ist anfangs stark und klingt über zwei bis vier Wochen langsam ab, das ist normal. Ein gestrichelter Ast steigt nach vier Wochen wieder an: dann bitte in die Praxis kommen.">
      {/* Achsen */}
      <path d={`M${NULL_X} ${NULL_Y} L${NULL_X} 130`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <path d={`M${NULL_X} ${NULL_Y} L${wx(6.4)} ${NULL_Y}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      {[0, 1, 2, 3, 4, 5, 6].map((w) => (
        <g key={w}>
          <path d={`M${wx(w)} ${NULL_Y} L${wx(w)} ${NULL_Y + 10}`} stroke={F.linie} strokeWidth="3" />
          <text x={wx(w)} y={NULL_Y + 38} textAnchor="middle" fontSize="22" fill={F.leise}>
            {w}
          </text>
        </g>
      ))}
      <Unterzeile x={wx(6.4)} y={NULL_Y + 72} anker="end">
        Wochen
      </Unterzeile>
      <Etikett x={NULL_X + 20} y={130}>
        Juckreiz
      </Etikett>

      {/* Zeitpunkte der Behandlung */}
      {[0, 2].map((w) => (
        <path key={w} d={`M${wx(w) - 12} ${NULL_Y - 2} L${wx(w) + 12} ${NULL_Y - 2} L${wx(w)} ${NULL_Y - 22} Z`} fill={F.kupferHell} />
      ))}
      <Unterzeile x={wx(1)} y={NULL_Y + 72} anker="middle" farbe={F.kupferHell}>
        Behandlung 1 und 2
      </Unterzeile>

      {/* Normaler Verlauf */}
      <Wachsen d={`M${wx(0)} 190 C${wx(1)} 200 ${wx(1.6)} 330 ${wx(2.4)} 420 S${wx(3.5)} 530 ${wx(4)} 540 L${wx(6)} 548`} farbe={F.kupfer} breite={8} dauer={4} />
      <Etikett x={wx(2.2)} y={220}>
        Normal: klingt langsam ab
      </Etikett>
      <Unterzeile x={wx(2.2)} y={250}>
        noch 2 bis 4 Wochen
      </Unterzeile>

      {/* Warnast */}
      <Folge ab={4.4} von={0}>
        <path d={`M${wx(4)} 540 C${wx(4.6)} 530 ${wx(5)} 440 ${wx(5.6)} 360`} fill="none" stroke={F.kupferHell} strokeWidth="6" strokeDasharray="12 10" strokeLinecap="round" />
        <Etikett x={wx(6.4)} y={330} anker="end" farbe={F.kupferHell}>
          Wieder stärker?
        </Etikett>
        <Unterzeile x={wx(6.4)} y={360} anker="end">
          bitte zu uns
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
