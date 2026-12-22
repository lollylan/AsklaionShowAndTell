import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Wann ein Knoten gezeigt werden soll: größer als etwa 5 cm, wächst rasch, hart oder nicht
// verschieblich, tief im Muskel, schmerzhaft. Vier Felder, die in Bewegung nacheinander erscheinen.

const SPALTEN = [200, 520];
const ZEILEN = [220, 450];

export default function LipomWarnzeichen() {
  const [xa, xb] = SPALTEN;
  const [ya, yb] = ZEILEN;
  return (
    <Zeichnung titel="Vier Warnzeichen bei einem Knoten unter der Haut: größer als etwa fünf Zentimeter, rasches Wachstum, hart oder nicht verschieblich, tief im Muskel gelegen. Auch ein schmerzhafter Knoten sollte gezeigt werden.">
      <Etikett x={360} y={76} anker="middle" farbe={F.kupferHell}>
        Dann bitte bald zeigen
      </Etikett>

      {/* 1: größer als 5 cm – Knoten über einem Lineal */}
      <Folge ab={0.4}>
        <ellipse cx={xa} cy={ya - 30} rx="92" ry="46" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <rect x={xa - 100} y={ya + 30} width="200" height="30" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${xa - 90 + i * 36} ${ya + 30} l0 ${i % 5 === 0 ? 18 : 12}`} stroke={F.tief} strokeWidth="3" />
        ))}
        <Etikett x={xa} y={ya + 100} anker="middle">
          größer als 5 cm
        </Etikett>
      </Folge>

      {/* 2: wächst rasch */}
      <Folge ab={1.2}>
        <ellipse cx={xb} cy={ya - 12} rx="96" ry="56" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeDasharray="8 8" />
        <ellipse cx={xb} cy={ya - 12} rx="44" ry="26" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <Pfeil d={`M${xb + 50} ${ya - 12} L${xb + 86} ${ya - 12}`} farbe={F.linie} breite={4} />
        <Pfeil d={`M${xb - 50} ${ya - 12} L${xb - 86} ${ya - 12}`} farbe={F.linie} breite={4} />
        <Etikett x={xb} y={ya + 100} anker="middle">
          wächst rasch
        </Etikett>
      </Folge>

      {/* 3: hart, nicht verschieblich */}
      <Folge ab={2}>
        <path d={`M${xa - 60} ${yb - 60} L${xa - 20} ${yb - 76} L${xa + 40} ${yb - 66} L${xa + 70} ${yb - 30} L${xa + 50} ${yb + 16} L${xa - 10} ${yb + 26} L${xa - 64} ${yb + 2} Z`} fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {[-70, -24, 24, 70].map((dx) => (
          <path key={dx} d={`M${xa + dx * 0.6} ${yb + 10} L${xa + dx} ${yb + 52}`} stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        ))}
        <path d={`M${xa - 100} ${yb + 54} L${xa + 100} ${yb + 54}`} {...KONTUR} />
        <Etikett x={xa} y={yb + 100} anker="middle">
          hart, sitzt fest
        </Etikett>
      </Folge>

      {/* 4: tief im Muskel */}
      <Folge ab={2.8}>
        <path d={`M${xb - 110} ${yb - 70} L${xb + 110} ${yb - 70}`} {...KONTUR} />
        <rect x={xb - 110} y={yb - 66} width="220" height="34" fill={F.petrolDunkel} />
        <rect x={xb - 110} y={yb - 32} width="220" height="90" rx="8" fill={F.petrolHell} />
        {[-12, 10, 32].map((dy) => (
          <path key={dy} d={`M${xb - 98} ${yb + dy} L${xb + 98} ${yb + dy}`} stroke={F.petrol} strokeWidth="3" strokeLinecap="round" />
        ))}
        <ellipse cx={xb} cy={yb + 10} rx="58" ry="30" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <Etikett x={xb} y={yb + 100} anker="middle">
          tief im Muskel
        </Etikett>
      </Folge>

      <Folge ab={3.6}>
        <Etikett x={360} y={636} anker="middle" farbe={F.kupferHell}>
          Oder der Knoten schmerzt
        </Etikett>
      </Folge>
      <Unterzeile x={360} y={672} anker="middle">
        rot, heiß und sehr schmerzhaft: am selben Tag
      </Unterzeile>
    </Zeichnung>
  );
}
