import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Wundversorgung in drei Schritten, jeweils ein Schnitt durch die Wunde: reinigen und Beläge
// entfernen, mit einer Wundauflage feucht halten, die Wunde heilt vom Rand her zu.
// In Bewegung erscheinen die Schritte nacheinander, im ersten läuft die Spüllösung.

const MITTEN = [130, 360, 590];
const OBEN = 300;

function Haut({ cx, breite, tiefe }: { cx: number; breite: number; tiefe: number }) {
  return (
    <g>
      <rect x={cx - 98} y={OBEN} width="196" height="130" rx="10" fill={F.petrol} />
      <rect x={cx - 98} y={OBEN} width="196" height="24" fill={F.petrolHell} />
      <path d={`M${cx - breite} ${OBEN} Q${cx} ${OBEN + tiefe * 2} ${cx + breite} ${OBEN} Z`} fill={F.tief} stroke={F.kupferHell} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${cx - 98} ${OBEN} L${cx - breite} ${OBEN} M${cx + breite} ${OBEN} L${cx + 98} ${OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export default function OffenesBeinWunde() {
  return (
    <Zeichnung
      spiegelbar
      titel="Wundversorgung in drei Schritten: Erstens die Wunde spülen und Beläge entfernen. Zweitens mit einer Wundauflage feucht halten. Drittens heilt die Wunde langsam vom Rand her zu. Nichts selbst in die Wunde geben."
    >
      <Etikett x={360} y={86} anker="middle">
        Bei jedem Verbandwechsel
      </Etikett>

      <Folge ab={0.5}>
        <Haut cx={MITTEN[0]} breite={62} tiefe={50} />
        {[-26, 2, 26].map((d) => (
          <ellipse key={d} cx={MITTEN[0] + d} cy={OBEN + 22 + Math.abs(d) / 4} rx="11" ry="7" fill={F.kupferHell} />
        ))}
        <path d={`M${MITTEN[0] - 40} 170 L${MITTEN[0] + 10} 170 L${MITTEN[0] + 4} 210 L${MITTEN[0] - 34} 210 Z`} fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d={`M${MITTEN[0] - 14} 212 L${MITTEN[0] - 4} 286`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeDasharray="8 10" />
        <Fluss d={`M${MITTEN[0] - 14} 212 L${MITTEN[0] - 4} 300`} dauer={0.9} ab={0.5} />
      </Folge>
      <Pfeil d="M240 365 L258 365" farbe={F.leise} breite={4} />

      <Folge ab={2}>
        <Haut cx={MITTEN[1]} breite={62} tiefe={50} />
        {[-22, 0, 22].map((d) => (
          <path key={d} d={`M${MITTEN[1] + d} ${OBEN + 12} q5 8 0 13 q-5 -5 0 -13 Z`} fill={F.linie} />
        ))}
        <rect x={MITTEN[1] - 80} y={OBEN - 22} width="160" height="20" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      </Folge>
      <Pfeil d="M470 365 L488 365" farbe={F.leise} breite={4} />

      <Folge ab={3.5}>
        <Haut cx={MITTEN[2]} breite={26} tiefe={20} />
        <path d={`M${MITTEN[2] - 62} ${OBEN} L${MITTEN[2] - 26} ${OBEN} M${MITTEN[2] + 26} ${OBEN} L${MITTEN[2] + 62} ${OBEN}`} stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" />
        <Pfeil d={`M${MITTEN[2] - 84} ${OBEN - 28} L${MITTEN[2] - 34} ${OBEN - 28}`} farbe={F.linie} breite={5} />
        <Pfeil d={`M${MITTEN[2] + 84} ${OBEN - 28} L${MITTEN[2] + 34} ${OBEN - 28}`} farbe={F.linie} breite={5} />
      </Folge>

      {(
        [
          ['Reinigen', 'Beläge entfernen'],
          ['Feucht halten', 'mit Wundauflage'],
          ['Heilt vom Rand', 'braucht Geduld'],
        ] as const
      ).map(([titel, zusatz], i) => (
        <g key={titel}>
          <Etikett x={MITTEN[i]} y={490} anker="middle">
            {titel}
          </Etikett>
          <Unterzeile x={MITTEN[i]} y={522} anker="middle">
            {zusatz}
          </Unterzeile>
        </g>
      ))}

      <path d="M60 584 L660 584" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={646} anker="middle" farbe={F.kupferHell}>
        Nichts selbst in die Wunde geben
      </Etikett>
    </Zeichnung>
  );
}
