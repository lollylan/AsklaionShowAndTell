import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Verordnungsblatt links, rechts daneben die vier Angaben und die beiden Kreuze.

const FELDER = [
  { y: 150, titel: 'Diagnose', zeile: 'Warum?' },
  { y: 250, titel: 'Heilmittel', zeile: 'Welche Behandlung?' },
  { y: 350, titel: 'Anzahl', zeile: 'Wie viele Termine?' },
  { y: 450, titel: 'Häufigkeit', zeile: 'Wie oft pro Woche?' },
];

export default function HeilmittelverordnungRezept() {
  return (
    <Zeichnung titel="Eine Heilmittelverordnung: Darauf stehen Diagnose, Heilmittel, Anzahl der Behandlungen und Häufigkeit pro Woche. Dazu gibt es Kästchen für Hausbesuch und für dringlichen Behandlungsbedarf.">
      <rect x="50" y="70" width="300" height="580" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="74" y="92" width="150" height="14" rx="5" fill={F.petrol} />

      {FELDER.map((f, i) => (
        <Folge key={f.titel} ab={0.4 + i * 0.8}>
          <rect x="74" y={f.y - 26} width="252" height="52" rx="6" fill="none" stroke={F.petrol} strokeWidth="3" />
          <line x1="90" y1={f.y} x2={i % 2 ? 230 : 290} y2={f.y} stroke={F.petrolDunkel} strokeWidth="6" strokeLinecap="round" />
          <Zeiger von={[400, f.y - 8]} nach={[338, f.y - 8]} />
          <Etikett x={412} y={f.y - 2}>
            {f.titel}
          </Etikett>
          <Unterzeile x={412} y={f.y + 28}>
            {f.zeile}
          </Unterzeile>
        </Folge>
      ))}

      <Folge ab={3.8}>
        <rect x="78" y="530" width="30" height="30" rx="5" fill="none" stroke={F.petrolDunkel} strokeWidth="4" />
        <line x1="122" y1="545" x2="220" y2="545" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
        <rect x="78" y="588" width="30" height="30" rx="5" fill="none" stroke={F.kupfer} strokeWidth="4" />
        <path d="M84 594 L102 612 M102 594 L84 612" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
        <line x1="122" y1="603" x2="250" y2="603" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
        <Zeiger von={[400, 545]} nach={[116, 545]} />
        <Etikett x={412} y={554}>
          Hausbesuch
        </Etikett>
        <Zeiger von={[400, 603]} nach={[116, 603]} />
        <Etikett x={412} y={612} farbe={F.kupferHell}>
          Dringlich
        </Etikett>
        <Unterzeile x={412} y={642}>
          Beginn in 14 Tagen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
