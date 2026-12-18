import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const LAEPPCHEN: [number, number][] = [
  [330, 250], [300, 330], [320, 420], [360, 480], [390, 300],
];

/** Brust von der Seite mit Drüsenläppchen und Milchgängen, darin eine glatte Zyste. */
export default function Brustzyste() {
  return (
    <Zeichnung titel="Brust von der Seite mit Drüsenläppchen und Milchgängen, die zur Brustwarze laufen. Im Drüsengewebe liegt eine runde, glatte, mit Flüssigkeit gefüllte Zyste">
      <path d="M200 90 L200 640" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      <path
        d="M200 150 C420 170 566 296 566 400 C566 486 482 546 380 546 C300 546 240 530 200 520 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      <ellipse cx="572" cy="400" rx="12" ry="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      {LAEPPCHEN.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x} ${y} Q${(x + 560) / 2} ${(y + 400) / 2 + 10} 560 400`} fill="none" stroke={F.leise} strokeWidth="3" />
          <circle cx={x} cy={y} r="18" fill={F.petrolHell} stroke={F.leise} strokeWidth="2" />
        </g>
      ))}

      <Folge ab={0.8}>
        <g className="brustzyste-zyste-form">
          <circle cx="440" cy="350" r="40" fill={F.leise} stroke={F.linie} strokeWidth="4" />
          <ellipse cx="428" cy="336" rx="10" ry="7" fill={F.creme} opacity="0.55" />
        </g>
        <Zeiger von={[540, 190]} nach={[464, 320]} />
        <Etikett x={500} y={140}>
          Zyste
        </Etikett>
        <Unterzeile x={500} y={172}>
          glatt und prall
        </Unterzeile>
      </Folge>

      <Zeiger von={[120, 590]} nach={[300, 440]} />
      <Etikett x={40} y={626}>
        Drüsengewebe
      </Etikett>
      <Unterzeile x={680} y={470} anker="end">
        Brustwarze
      </Unterzeile>
    </Zeichnung>
  );
}
