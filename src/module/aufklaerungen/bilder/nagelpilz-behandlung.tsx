import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Großer Zeh von oben (wie fusspilz-nagel), Mitte bei x = 0, Nagelwurzel unten. */
const ZEH = 'M-95 540 L-95 300 C-95 170 95 170 95 300 L95 540';
const NAGEL = 'M-66 248 C-60 212 60 212 66 248 L70 400 C70 424 -70 424 -70 400 Z';

/** Ein Zeh; `krank` = bis zu welcher Höhe (von vorn) der Nagel noch Pilz hat. */
function Zeh({ x, krank, clip }: { x: number; krank: number; clip: string }) {
  return (
    <g transform={`translate(${x} 0) scale(0.85)`}>
      <defs>
        <clipPath id={clip}>
          <path d={NAGEL} />
        </clipPath>
      </defs>
      <path d={ZEH} {...KONTUR} fill={F.petrol} />
      <path d={NAGEL} fill={F.petrolHell} />
      {krank > 0 && (
        <g clipPath={`url(#${clip})`}>
          <path d={`M-80 200 L80 200 L80 ${krank} C40 ${krank + 18} -20 ${krank - 14} -80 ${krank + 8} Z`} fill={F.kupfer} />
        </g>
      )}
      <path d={NAGEL} fill="none" stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

/** Zeitverlauf: Der gesunde Nagel wächst von hinten nach und schiebt den Pilz nach vorn hinaus. */
export default function NagelpilzBehandlung() {
  return (
    <Zeichnung titel="Drei große Zehen von oben im Zeitverlauf: zu Beginn ist fast der ganze Nagel vom Pilz befallen, nach einem halben Jahr wächst von hinten gesunder Nagel nach, nach etwa einem Jahr ist der Nagel wieder gesund. So lange wird behandelt">
      <Zeh x={130} krank={390} clip="nagelpilz-behandlung-a" />
      <Folge ab={1.2}>
        <Zeh x={360} krank={300} clip="nagelpilz-behandlung-b" />
      </Folge>
      <Folge ab={2.4}>
        <Zeh x={590} krank={0} clip="nagelpilz-behandlung-c" />
      </Folge>

      <Etikett x={130} y={110} anker="middle" farbe={F.kupferHell}>
        Beginn
      </Etikett>
      <Etikett x={360} y={110} anker="middle">
        halbes Jahr
      </Etikett>
      <Etikett x={590} y={110} anker="middle">
        ein Jahr
      </Etikett>

      {/* Zeitachse */}
      <line x1="70" y1="520" x2="650" y2="520" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <Wachsen d="M70 520 L640 520" farbe={F.linie} breite={6} dauer={3.2} ab={0.4} />
      <path d="M636 506 L660 520 L636 534 Z" fill={F.linie} />
      <circle cx="130" cy="520" r="9" fill={F.kupfer} />
      <circle cx="360" cy="520" r="9" fill={F.linie} />
      <circle cx="590" cy="520" r="9" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />

      <Etikett x={360} y={600} anker="middle">
        Lack oder Tabletten
      </Etikett>
      <Unterzeile x={360} y={634} anker="middle">
        bis der Nagel gesund nachgewachsen ist
      </Unterzeile>
    </Zeichnung>
  );
}
