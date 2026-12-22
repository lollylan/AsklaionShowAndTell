import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Fieberkurve über eine Woche: Beim gewöhnlichen Infekt steigt das Fieber rasch und klingt nach
// wenigen Tagen ab. Bleibt es länger als drei Tage (gestrichelt), wird abgeklärt.
// In Bewegung zeichnet sich die Kurve, danach erscheint der gestrichelte Ast.

const NULL_X = 110;
const NULL_Y = 560;
const TAG = 78;
const tx = (t: number) => NULL_X + t * TAG;
const ty = (grad: number) => NULL_Y - (grad - 36.5) * 120;

export default function FieberErwachseneVerlauf() {
  return (
    <Zeichnung titel="Fieberkurve über sieben Tage. Beim gewöhnlichen Infekt steigt die Temperatur am ersten Tag auf etwa 39 Grad und fällt bis zum dritten oder vierten Tag wieder auf normal. Ein gestrichelter Ast bleibt hoch: Dauert das Fieber länger als drei Tage, bitte in die Praxis kommen.">
      {/* Achsen */}
      <path d={`M${NULL_X} ${NULL_Y} L${NULL_X} 120`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      <path d={`M${NULL_X} ${NULL_Y} L${tx(7.3)} ${NULL_Y}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((t) => (
        <g key={t}>
          <path d={`M${tx(t)} ${NULL_Y} L${tx(t)} ${NULL_Y + 10}`} stroke={F.linie} strokeWidth="3" />
          <text x={tx(t)} y={NULL_Y + 38} textAnchor="middle" fontSize="22" fill={F.leise}>
            {t}
          </text>
        </g>
      ))}
      {[37, 38, 39, 40].map((g) => (
        <g key={g}>
          <path d={`M${NULL_X - 10} ${ty(g)} L${NULL_X} ${ty(g)}`} stroke={F.linie} strokeWidth="3" />
          <text x={NULL_X - 18} y={ty(g) + 8} textAnchor="end" fontSize="22" fill={F.leise}>
            {g}
          </text>
        </g>
      ))}
      <Unterzeile x={tx(7.3)} y={NULL_Y + 72} anker="end">
        Tage
      </Unterzeile>
      <Etikett x={NULL_X + 20} y={112}>
        Temperatur
      </Etikett>

      {/* Fiebergrenze und Tag 3 */}
      <path d={`M${NULL_X} ${ty(38)} L${tx(7.2)} ${ty(38)}`} stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />
      <path d={`M${tx(3)} ${NULL_Y} L${tx(3)} 150`} stroke={F.leise} strokeWidth="2" strokeDasharray="6 10" />

      {/* Gewöhnlicher Infekt */}
      <Wachsen
        d={`M${tx(0)} ${ty(37)} C${tx(0.2)} ${ty(38.6)} ${tx(0.7)} ${ty(39)} ${tx(1.1)} ${ty(39)} C${tx(1.8)} ${ty(39)} ${tx(2.1)} ${ty(38.5)} ${tx(2.6)} ${ty(37.9)} S${tx(3.6)} ${ty(37)} ${tx(4.2)} ${ty(37)} L${tx(7)} ${ty(37)}`}
        farbe={F.kupfer}
        breite={8}
        dauer={4}
      />
      <Etikett x={tx(7.2)} y={ty(37) - 26} anker="end">
        klingt von selbst ab
      </Etikett>

      {/* Fieber bleibt */}
      <Folge ab={4.4} von={0}>
        <path
          d={`M${tx(1.8)} ${ty(38.9)} C${tx(2.6)} ${ty(38.5)} ${tx(3)} ${ty(39.1)} ${tx(3.8)} ${ty(38.8)} S${tx(5)} ${ty(39.1)} ${tx(6.6)} ${ty(38.9)}`}
          fill="none"
          stroke={F.kupferHell}
          strokeWidth="6"
          strokeDasharray="12 10"
          strokeLinecap="round"
        />
        <Etikett x={tx(7.2)} y={176} anker="end" farbe={F.kupferHell}>
          Länger als 3 Tage?
        </Etikett>
        <Unterzeile x={tx(7.2)} y={206} anker="end">
          bitte zu uns
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
