import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Notfall Sepsis: oben die Uhr (jede Stunde zählt) und der Notruf, unten die drei Schritte im
// Krankenhaus. In Bewegung läuft die Uhr an, danach erscheinen die Schritte nacheinander.

const UX = 170;
const UY = 200;
const SPALTEN = [130, 360, 590];
const KY = 470;

function Kasten({ x }: { x: number }) {
  return <rect x={x - 90} y={KY - 80} width="180" height="160" rx="16" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />;
}

export default function SepsisNotfall() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Oben eine Uhr: Bei einer Sepsis zählt jede Stunde, deshalb sofort den Notruf 112 wählen, die Infektion nennen und nach Sepsis fragen. Unten die Behandlung im Krankenhaus: sofort Antibiotika, Flüssigkeit über die Vene und Überwachung, oft auf der Intensivstation.">
      {/* Uhr */}
      <circle cx={UX} cy={UY} r="100" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <Wachsen d={`M${UX} ${UY - 46} A46 46 0 0 1 ${UX + 46} ${UY}`} farbe={F.kupfer} breite={92} dauer={2.4} ab={0.3} kappe="butt" />
      <circle cx={UX} cy={UY} r="100" {...KONTUR} />
      {[0, 90, 180, 270].map((w) => (
        <line key={w} x1={UX} y1={UY - 98} x2={UX} y2={UY - 82} stroke={F.linie} strokeWidth="4" strokeLinecap="round" transform={`rotate(${w} ${UX} ${UY})`} />
      ))}
      <path d={`M${UX} ${UY} L${UX} ${UY - 70} M${UX} ${UY} L${UX + 52} ${UY}`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
      <circle cx={UX} cy={UY} r="7" fill={F.linie} />

      <Etikett x={320} y={150} farbe={F.kupferHell}>
        Sofort 112 rufen
      </Etikett>
      <Unterzeile x={320} y={190}>
        Infektion nennen
      </Unterzeile>
      <Unterzeile x={320} y={222}>
        nach Sepsis fragen
      </Unterzeile>
      <Unterzeile x={320} y={254}>
        nicht bis morgen warten
      </Unterzeile>

      <Etikett x={40} y={364}>
        Im Krankenhaus
      </Etikett>

      <Folge ab={2.6}>
        <Kasten x={a} />
        {/* Fläschchen mit Antibiotikum */}
        <rect x={a - 18} y={KY - 58} width="36" height="20" rx="4" fill={F.linie} />
        <path d={`M${a - 12} ${KY - 38} L${a - 12} ${KY - 26} L${a - 32} ${KY - 10} L${a - 32} ${KY + 54} L${a + 32} ${KY + 54} L${a + 32} ${KY - 10} L${a + 12} ${KY - 26} L${a + 12} ${KY - 38} Z`} {...KONTUR} fill={F.petrol} />
        <rect x={a - 30} y={KY + 6} width="60" height="46" fill={F.kupfer} />
      </Folge>
      <Folge ab={3.4}>
        <Pfeil d={`M${a + 100} ${KY} L${b - 104} ${KY}`} farbe={F.leise} breite={4} />
        <Kasten x={b} />
        {/* Infusionsbeutel */}
        <path d={`M${b - 34} ${KY - 60} L${b + 34} ${KY - 60} L${b + 34} ${KY + 4} C${b + 34} ${KY + 22} ${b + 10} ${KY + 22} ${b} ${KY + 30} C${b - 10} ${KY + 22} ${b - 34} ${KY + 22} ${b - 34} ${KY + 4} Z`} {...KONTUR} fill={F.petrolHell} />
        <path d={`M${b - 32} ${KY - 22} L${b + 32} ${KY - 22}`} stroke={F.linie} strokeWidth="3" />
        <path d={`M${b} ${KY + 30} L${b} ${KY + 62}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <path d={`M${b + 20} ${KY + 40} c-8 12 -8 20 0 20 c8 0 8 -8 0 -20 Z`} fill={F.kupferHell} />
      </Folge>
      <Folge ab={4.2}>
        <Pfeil d={`M${b + 100} ${KY} L${c - 104} ${KY}`} farbe={F.leise} breite={4} />
        <Kasten x={c} />
        {/* Überwachungsmonitor */}
        <rect x={c - 62} y={KY - 52} width="124" height="84" rx="10" fill={F.tief} stroke={F.linie} strokeWidth="4" />
        <path d={`M${c - 50} ${KY - 8} l26 0 l10 -26 l14 48 l12 -34 l8 12 l30 0`} fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${c} ${KY + 32} L${c} ${KY + 52} M${c - 34} ${KY + 54} L${c + 34} ${KY + 54}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      </Folge>

      <Etikett x={a} y={602} anker="middle" farbe={F.kupferHell}>
        Antibiotika
      </Etikett>
      <Unterzeile x={a} y={634} anker="middle">
        sofort
      </Unterzeile>
      <Etikett x={b} y={602} anker="middle">
        Flüssigkeit
      </Etikett>
      <Unterzeile x={b} y={634} anker="middle">
        über die Vene
      </Unterzeile>
      <Etikett x={c} y={602} anker="middle">
        Überwachung
      </Etikett>
      <Unterzeile x={c} y={634} anker="middle">
        oft Intensivstation
      </Unterzeile>
    </Zeichnung>
  );
}
