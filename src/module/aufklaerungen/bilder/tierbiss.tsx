import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Warum Bisse tückisch sind: Schnitt durch Haut, Sehne und Gelenk. Links sticht ein spitzer
// Katzenzahn durch eine winzige Öffnung bis an Sehne und Gelenk, rechts reißt ein breiter
// Hundezahn die Haut auf. In Bewegung erscheinen zuletzt die Keime in der Tiefe.

const OBEN = 300;

const KEIME_TIEF: [number, number][] = [
  [196, 436],
  [226, 446],
  [210, 468],
  [184, 462],
  [238, 470],
  [214, 420],
];
const KEIME_FLACH: [number, number][] = [
  [470, 352],
  [500, 372],
  [530, 350],
  [488, 392],
  [516, 396],
];

export default function Tierbiss() {
  return (
    <Zeichnung titel="Schnitt durch Haut, Sehne und Gelenk: Ein spitzer Katzenzahn sticht durch eine kleine Öffnung tief bis an Sehne und Gelenk, ein Hundezahn reißt und quetscht die Haut. In beiden Fällen gelangen Keime tief in die Wunde.">
      {/* Gewebe */}
      <rect x="40" y={OBEN + 170} width="640" height="100" rx="10" fill={F.petrolDunkel} />
      <rect x="40" y={OBEN + 50} width="640" height="90" fill={F.petrol} />
      <rect x="40" y={OBEN + 140} width="640" height="30" fill={F.creme} />
      <rect x="40" y={OBEN} width="640" height="50" fill={F.petrolHell} />
      {/* Gelenkspalt */}
      <path d={`M300 ${OBEN + 172} C280 ${OBEN + 200} 320 ${OBEN + 240} 300 ${OBEN + 268}`} stroke={F.leise} strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Hundebiss: aufgerissene Haut */}
      <path d={`M430 ${OBEN - 2} L500 ${OBEN + 96} L570 ${OBEN - 2} Z`} fill={F.kupfer} opacity="0.85" />
      <path d={`M40 ${OBEN} L204 ${OBEN} M220 ${OBEN} L430 ${OBEN} M570 ${OBEN} L680 ${OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {/* Stichkanal der Katze */}
      <path d={`M212 ${OBEN} L212 ${OBEN + 150}`} stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />

      {/* Zähne */}
      <path d="M186 150 C190 250 204 380 212 440 C220 380 234 250 238 150 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M440 150 C446 250 480 340 500 376 C520 340 554 250 560 150 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />

      <Folge ab={1.2} von={0}>
        <g fill={F.kupferHell} stroke={F.kupfer} strokeWidth="2">
          {KEIME_TIEF.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />
          ))}
        </g>
      </Folge>
      <Folge ab={2.2} von={0}>
        <g fill={F.kupferHell} stroke={F.kupfer} strokeWidth="2">
          {KEIME_FLACH.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />
          ))}
        </g>
      </Folge>

      <Etikett x={212} y={92} anker="middle">
        Katzenzahn
      </Etikett>
      <Unterzeile x={212} y={122} anker="middle">
        spitz, sticht tief
      </Unterzeile>
      <Etikett x={500} y={92} anker="middle">
        Hundezahn
      </Etikett>
      <Unterzeile x={500} y={122} anker="middle">
        reißt und quetscht
      </Unterzeile>

      <Etikett x={664} y={OBEN + 35} anker="end">
        Haut
      </Etikett>
      <Etikett x={664} y={OBEN + 164} anker="end" farbe={F.tief}>
        Sehne
      </Etikett>
      <Etikett x={664} y={OBEN + 230} anker="end">
        Gelenk
      </Etikett>

      <Etikett x={360} y={640} anker="middle" farbe={F.kupferHell}>
        Keime sitzen tief in der Wunde
      </Etikett>
      <Unterzeile x={360} y={672} anker="middle">
        die kleine Öffnung schließt sich schnell
      </Unterzeile>
    </Zeichnung>
  );
}
