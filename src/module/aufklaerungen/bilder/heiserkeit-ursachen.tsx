import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Sechs Ursachen für Heiserkeit als Symbole: Erkältung, überlastete Stimme, Rauchen,
// Magensäure, Kortison-Spray und seltener Knötchen oder Tumor. In Bewegung erscheinen sie nacheinander.

const S = [130, 360, 590];
const R1 = 150;
const R2 = 450;

function Text({ x, y, name, zusatz, farbe }: { x: number; y: number; name: string; zusatz: string; farbe?: string }) {
  return (
    <>
      <Etikett x={x} y={y + 112} anker="middle" farbe={farbe}>
        {name}
      </Etikett>
      <Unterzeile x={x} y={y + 142} anker="middle">
        {zusatz}
      </Unterzeile>
    </>
  );
}

export default function HeiserkeitUrsachen() {
  const [a, b, c] = S;
  return (
    <Zeichnung titel="Sechs Ursachen für Heiserkeit: am häufigsten eine Erkältung durch Viren, dann eine überlastete Stimme durch viel und lautes Sprechen, Rauchen und Alkohol, aufsteigende Magensäure, Kortison-Sprays gegen Asthma und seltener Knötchen, eine Lähmung oder ein Tumor an den Stimmlippen.">
      {/* Erkältung: Virus */}
      <Folge ab={0.2}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((w) => (
          <line key={w} x1={a} y1={R1 - 36} x2={a} y2={R1 - 58} stroke={F.kupferHell} strokeWidth="7" strokeLinecap="round" transform={`rotate(${w} ${a} ${R1})`} />
        ))}
        <circle cx={a} cy={R1} r="38" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <Text x={a} y={R1} name="Erkältung" zusatz="am häufigsten" farbe={F.kupferHell} />
      </Folge>

      {/* Überlastung: Sprechtrichter mit Schallwellen */}
      <Folge ab={0.9}>
        <path d={`M${b - 70} ${R1 - 16} L${b - 30} ${R1 - 16} L${b + 20} ${R1 - 52} L${b + 20} ${R1 + 52} L${b - 30} ${R1 + 16} L${b - 70} ${R1 + 16} Z`} {...KONTUR} fill={F.petrolHell} />
        {[40, 60, 80].map((r) => (
          <path key={r} d={`M${b + r} ${R1 - r * 0.55} Q${b + r + 18} ${R1} ${b + r} ${R1 + r * 0.55}`} {...KONTUR} stroke={F.leise} />
        ))}
        <Text x={b} y={R1} name="Überlastung" zusatz="viel und laut reden" />
      </Folge>

      {/* Rauchen */}
      <Folge ab={1.6}>
        <rect x={c - 70} y={R1 + 10} width="110" height="26" rx="4" {...KONTUR} fill={F.creme} />
        <rect x={c + 40} y={R1 + 10} width="30" height="26" rx="4" {...KONTUR} fill={F.kupfer} />
        <path d={`M${c + 56} ${R1 - 6} c-18 -18 18 -30 0 -48 M${c + 30} ${R1 - 10} c-14 -14 14 -24 0 -38`} {...KONTUR} stroke={F.leise} />
        <Text x={c} y={R1} name="Rauchen" zusatz="auch Alkohol" />
      </Folge>

      {/* Magensäure */}
      <Folge ab={2.3}>
        <path d={`M${a - 14} ${R2 - 60} L${a - 14} ${R2 - 26} C${a - 70} ${R2 - 20} ${a - 74} ${R2 + 56} ${a - 10} ${R2 + 56} C${a + 50} ${R2 + 56} ${a + 70} ${R2 + 6} ${a + 40} ${R2 - 22} C${a + 26} ${R2 - 34} ${a + 12} ${R2 - 30} ${a + 12} ${R2 - 60}`} {...KONTUR} fill={F.petrolHell} />
        <path d={`M${a - 52} ${R2 + 22} q20 -10 40 0 t40 0 q14 -4 18 -6 C${a + 44} ${R2 + 50} ${a + 20} ${R2 + 54} ${a - 10} ${R2 + 54} C${a - 40} ${R2 + 54} ${a - 54} ${R2 + 40} ${a - 52} ${R2 + 22} Z`} fill={F.kupfer} />
        <Pfeil d={`M${a - 1} ${R2 + 6} L${a - 1} ${R2 - 70}`} farbe={F.kupferHell} breite={6} />
        <Text x={a} y={R2} name="Magensäure" zusatz="steigt nach oben" />
      </Folge>

      {/* Spray */}
      <Folge ab={3}>
        <rect x={b - 34} y={R2 - 66} width="44" height="70" rx="8" {...KONTUR} fill={F.kupferHell} />
        <path d={`M${b - 44} ${R2 - 20} L${b + 20} ${R2 - 20} L${b + 20} ${R2 + 26} L${b + 62} ${R2 + 26} L${b + 62} ${R2 + 58} L${b - 44} ${R2 + 58} Z`} {...KONTUR} fill={F.petrolHell} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={b + 78 + i * 14} cy={R2 + 42 + (i - 1) * 8} r="4" fill={F.leise} />
        ))}
        <Text x={b} y={R2} name="Kortison-Spray" zusatz="gegen Asthma" />
      </Folge>

      {/* Seltener: Knötchen an den Stimmlippen */}
      <Folge ab={3.7}>
        <ellipse cx={c} cy={R2} rx="58" ry="66" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d={`M${c} ${R2 - 44} L${c + 28} ${R2 + 38} Q${c} ${R2 + 52} ${c - 28} ${R2 + 38} Z`} fill={F.tief} />
        <path d={`M${c} ${R2 - 44} L${c - 28} ${R2 + 38} M${c} ${R2 - 44} L${c + 28} ${R2 + 38}`} stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
        <circle cx={c - 11} cy={R2 - 6} r="8" fill={F.kupfer} />
        <circle cx={c + 11} cy={R2 - 6} r="8" fill={F.kupfer} />
        <Text x={c} y={R2} name="Seltener" zusatz="Knötchen, Tumor" />
      </Folge>

      <Unterzeile x={360} y={676} anker="middle">
        Wer raucht, hat ein höheres Risiko für Kehlkopfkrebs
      </Unterzeile>
    </Zeichnung>
  );
}
