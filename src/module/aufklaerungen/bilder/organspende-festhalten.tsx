import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Drei Wege, die Entscheidung festzuhalten: Ausweis, Online-Register, Patientenverfügung.
// Unten: mit den Angehörigen sprechen.

const SPALTEN = [130, 360, 590];
const MITTE = 220;

export default function OrganspendeFesthalten() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Die Entscheidung zur Organspende festhalten: im Organspendeausweis, im Online-Register ab 16 Jahren oder in der Patientenverfügung. Außerdem den Angehörigen sagen, was man möchte.">
      <Etikett x={360} y={66} anker="middle">
        Entscheidung festhalten
      </Etikett>

      {/* Ausweis */}
      <g transform={`translate(${a} ${MITTE})`}>
        <rect x="-76" y="-50" width="152" height="100" rx="10" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <rect x="-76" y="-50" width="152" height="28" rx="10" fill={F.kupfer} />
        <rect x="-60" y="-8" width="18" height="18" rx="3" fill="none" stroke={F.tief} strokeWidth="3" />
        <path d="M-57 0 L-52 6 L-44 -6" fill="none" stroke={F.tief} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="-32" y1="1" x2="56" y2="1" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
        <rect x="-60" y="18" width="18" height="18" rx="3" fill="none" stroke={F.tief} strokeWidth="3" />
        <line x1="-32" y1="27" x2="36" y2="27" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Register am Bildschirm */}
      <Folge ab={1}>
        <g transform={`translate(${b} ${MITTE})`}>
          <rect x="-72" y="-58" width="144" height="96" rx="8" {...KONTUR} fill={F.tief} />
          <path d="M-96 56 L96 56 L80 38 L-80 38 Z" {...KONTUR} fill={F.petrol} />
          <rect x="-52" y="-40" width="60" height="12" rx="5" fill={F.petrolHell} />
          <rect x="-52" y="-16" width="104" height="12" rx="5" fill={F.leise} />
          <rect x="-52" y="6" width="50" height="18" rx="6" fill={F.kupfer} />
        </g>
      </Folge>

      {/* Patientenverfügung */}
      <Folge ab={2}>
        <g transform={`translate(${c} ${MITTE})`}>
          <rect x="-56" y="-70" width="112" height="140" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <rect x="-40" y="-54" width="60" height="12" rx="5" fill={F.petrol} />
          {[-26, -4, 18].map((dy) => (
            <line key={dy} x1="-40" y1={dy} x2="40" y2={dy} stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
          ))}
          <path d="M-36 52 C-22 34 -14 60 0 46 C10 38 18 54 34 44" fill="none" stroke={F.tief} strokeWidth="4" strokeLinecap="round" />
        </g>
      </Folge>

      <Etikett x={a} y={340} anker="middle">
        Ausweis
      </Etikett>
      <Unterzeile x={a} y={372} anker="middle">
        bei den Papieren
      </Unterzeile>
      <Folge ab={1}>
        <Etikett x={b} y={340} anker="middle">
          Register
        </Etikett>
        <Unterzeile x={b} y={372} anker="middle">
          online, ab 16
        </Unterzeile>
      </Folge>
      <Folge ab={2}>
        <Etikett x={c} y={340} anker="middle">
          Verfügung
        </Etikett>
        <Unterzeile x={c} y={372} anker="middle">
          als Absatz darin
        </Unterzeile>
      </Folge>

      {/* Angehörige */}
      <Folge ab={3}>
        <line x1="60" y1="430" x2="660" y2="430" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <g {...KONTUR}>
          <circle cx="130" cy="540" r="24" fill={F.petrolHell} />
          <path d="M82 640 C82 580 178 580 178 640 Z" fill={F.petrolHell} />
          <circle cx="290" cy="540" r="24" fill={F.petrol} />
          <path d="M242 640 C242 580 338 580 338 640 Z" fill={F.petrol} />
          <path d="M176 478 L244 478 Q254 478 254 488 L254 508 Q254 518 244 518 L214 518 L200 532 L202 518 L176 518 Q166 518 166 508 L166 488 Q166 478 176 478 Z" fill={F.creme} />
        </g>
        <path d="M184 498 L236 498" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <Etikett x={380} y={556}>
          Darüber sprechen
        </Etikett>
        <Unterzeile x={380} y={590}>
          Angehörige sollen wissen,
        </Unterzeile>
        <Unterzeile x={380} y={618}>
          was Sie möchten
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
