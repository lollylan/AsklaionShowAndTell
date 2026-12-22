import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vier Möglichkeiten auf dem Organspendeausweis als vier Karten.

const KARTEN = [
  { x: 40, y: 110, titel: 'Ja', zeile: 'Organe und Gewebe' },
  { x: 370, y: 110, titel: 'Ja, aber …', zeile: 'nur einzelne Organe' },
  { x: 40, y: 410, titel: 'Nein', zeile: 'keine Entnahme' },
  { x: 370, y: 410, titel: 'Jemand anderes', zeile: 'Person des Vertrauens' },
];

function Zeichen({ i }: { i: number }) {
  if (i === 0) {
    return (
      <g>
        <circle cx="0" cy="0" r="50" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-22 2 L-6 18 L24 -16" {...KONTUR} strokeWidth="9" />
      </g>
    );
  }
  if (i === 1) {
    return (
      <g>
        <circle cx="0" cy="0" r="50" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M0 0 L0 -50 A50 50 0 0 1 50 0 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-30 14 L-20 24 L-2 4" {...KONTUR} strokeWidth="7" />
      </g>
    );
  }
  if (i === 2) {
    return (
      <g>
        <circle cx="0" cy="0" r="50" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <path d="M-18 -18 L18 18 M18 -18 L-18 18" {...KONTUR} strokeWidth="9" />
      </g>
    );
  }
  return (
    <g>
      <circle cx="0" cy="0" r="50" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <circle cx="0" cy="-14" r="14" fill={F.creme} />
      <path d="M-26 30 C-26 2 26 2 26 30 Z" fill={F.creme} />
    </g>
  );
}

export default function OrganspendeEntscheidung() {
  return (
    <Zeichnung titel="Vier Möglichkeiten der Entscheidung zur Organspende: Ja zur Spende von Organen und Gewebe; Ja mit Einschränkung auf einzelne Organe; Nein, keine Entnahme; oder eine Person des Vertrauens entscheidet.">
      <Etikett x={360} y={66} anker="middle">
        Vier Möglichkeiten
      </Etikett>
      {KARTEN.map((k, i) => (
        <Folge key={k.titel} ab={0.4 + i * 0.9}>
          <rect x={k.x} y={k.y} width="310" height="260" rx="16" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
          <g transform={`translate(${k.x + 155} ${k.y + 86})`}>
            <Zeichen i={i} />
          </g>
          <Etikett x={k.x + 155} y={k.y + 186} anker="middle">
            {k.titel}
          </Etikett>
          <Unterzeile x={k.x + 155} y={k.y + 222} anker="middle">
            {k.zeile}
          </Unterzeile>
        </Folge>
      ))}
    </Zeichnung>
  );
}
