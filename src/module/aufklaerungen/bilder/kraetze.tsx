import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch die Haut: Die Milbe gräbt einen Gang in die Hornschicht und legt Eier ab,
// darunter sammeln sich Abwehrzellen – sie machen den Juckreiz. In Bewegung wächst der Gang
// von links nach rechts, die Eier erscheinen nacheinander, zuletzt die Milbe am Ende.

const OBEN = 250; // Hautoberfläche
const HORN = 60; // Dicke der Hornschicht
const GANG = 'M120 252 C170 300 230 268 290 290 S400 270 460 292 S560 286 590 290';
const EIER: [number, number][] = [
  [190, 290],
  [262, 284],
  [338, 286],
  [410, 282],
  [490, 290],
];
const KOT: [number, number][] = [
  [228, 285],
  [304, 291],
  [372, 282],
  [452, 291],
  [530, 289],
];

function Milbe({ x, y }: { x: number; y: number }) {
  const beine = [-14, 0, 14];
  return (
    <g>
      {beine.map((d) => (
        <g key={d} stroke={F.linie} strokeWidth="3" strokeLinecap="round">
          <line x1={x - 6 + d} y1={y - 18} x2={x - 14 + d} y2={y - 30} />
          <line x1={x - 6 + d} y1={y + 18} x2={x - 14 + d} y2={y + 30} />
        </g>
      ))}
      <ellipse cx={x} cy={y} rx="30" ry="21" fill={F.creme} stroke={F.kupfer} strokeWidth="4" />
      <circle cx={x + 32} cy={y} r="7" fill={F.kupfer} />
    </g>
  );
}

export default function Kraetze() {
  return (
    <Zeichnung titel="Schnitt durch die Haut: Eine winzige Milbe gräbt einen Gang in die oberste Hautschicht und legt darin Eier ab. Darunter sammeln sich Abwehrzellen, sie verursachen den Juckreiz.">
      {/* Hautschichten */}
      <rect x="40" y={OBEN + HORN + 100} width="640" height="150" rx="10" fill={F.petrolDunkel} />
      <rect x="40" y={OBEN + HORN} width="640" height="100" fill={F.petrol} />
      <rect x="40" y={OBEN} width="640" height={HORN} fill={F.petrolHell} />
      <path d={`M40 ${OBEN} L680 ${OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {[110, 230, 350, 470, 590].map((x) => (
        <path key={x} d={`M${x} ${OBEN + 18} l40 0 M${x + 20} ${OBEN + 40} l40 0`} stroke={F.leise} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      ))}

      {/* Eingang und Gang */}
      <path d={`M106 ${OBEN - 2} L134 ${OBEN - 2}`} stroke={F.tief} strokeWidth="8" strokeLinecap="round" />
      <Wachsen d={GANG} farbe={F.linie} breite={24} dauer={4} />
      <Wachsen d={GANG} farbe={F.tief} breite={16} dauer={4} />

      {KOT.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill={F.leise} />
      ))}
      {EIER.map(([x, y], i) => (
        <Folge key={x} ab={0.7 + i * 0.7} von={0}>
          <ellipse cx={x} cy={y} rx="9" ry="6" fill={F.creme} />
        </Folge>
      ))}
      <Folge ab={4} von={0}>
        <Milbe x={590} y={290} />
      </Folge>

      {/* Abwehrzellen unter dem Gang */}
      {[
        [210, 345],
        [260, 372],
        [320, 350],
        [380, 378],
        [430, 348],
        [490, 372],
        [545, 350],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" fill={F.kupfer} opacity="0.85" />
      ))}

      {/* Beschriftung */}
      <Etikett x={620} y={150} anker="end">
        Milbe
      </Etikett>
      <Unterzeile x={620} y={180} anker="end">
        kaum ½ Millimeter
      </Unterzeile>
      <Zeiger von={[604, 192]} nach={[594, 268]} />

      <Etikett x={60} y={110}>
        Gang in der Hornschicht
      </Etikett>
      <Unterzeile x={60} y={140}>
        mit Eiern und Kot
      </Unterzeile>
      <Zeiger von={[262, 152]} nach={[262, 280]} />

      <Etikett x={360} y={490} anker="middle">
        Abwehrzellen
      </Etikett>
      <Unterzeile x={360} y={520} anker="middle">
        sie machen den Juckreiz
      </Unterzeile>
      <Zeiger von={[360, 466]} nach={[380, 386]} />

      <Etikett x={360} y={640} anker="middle" farbe={F.kupferHell}>
        Juckt vor allem nachts
      </Etikett>
      <Unterzeile x={360} y={672} anker="middle">
        wenn die Haut unter der Decke warm wird
      </Unterzeile>
    </Zeichnung>
  );
}
