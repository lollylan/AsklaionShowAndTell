import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Früherkennung von Lungenkrebs: die Voraussetzungen als Liste mit Häkchen, die Erklärung
// „Packungsjahr“ und unten das Niedrigdosis-CT einmal im Jahr.

const PUNKTE: { y: number; titel: string; unter?: string }[] = [
  { y: 138, titel: '50 bis 75 Jahre alt' },
  { y: 212, titel: 'mindestens 25 Jahre geraucht' },
  { y: 286, titel: 'mindestens 15 Packungsjahre' },
  { y: 360, titel: 'raucht noch oder Rauchstopp', unter: 'vor weniger als 10 Jahren' },
];

function Haken({ x, y }: { x: number; y: number }) {
  return (
    <g className="zeichnung__aufrecht">
      <circle cx={x} cy={y} r="22" fill={F.kupfer} />
      <path d={`M${x - 11} ${y + 1} L${x - 3} ${y + 10} L${x + 12} ${y - 9}`} {...KONTUR} strokeWidth="5" />
    </g>
  );
}

export default function LungenrundherdFrueherkennung() {
  return (
    <Zeichnung titel="Wer Anspruch auf die Lungenkrebs-Früherkennung hat: 50 bis 75 Jahre alt, mindestens 25 Jahre geraucht, mindestens 15 Packungsjahre, raucht noch oder hat vor weniger als zehn Jahren aufgehört. Ein Packungsjahr ist eine Schachtel am Tag über ein Jahr. Dann gibt es alle zwölf Monate ein Niedrigdosis-CT">
      <Etikett x={56} y={70}>
        Wer hat Anspruch?
      </Etikett>
      {PUNKTE.map(({ y, titel, unter }, i) => (
        <Folge key={y} ab={0.4 + i * 0.8}>
          <Haken x={80} y={y - 9} />
          <Etikett x={124} y={y}>
            {titel}
          </Etikett>
          {unter && (
            <Unterzeile x={124} y={y + 30}>
              {unter}
            </Unterzeile>
          )}
        </Folge>
      ))}

      {/* Packungsjahr: eine Schachtel am Tag, ein Jahr lang */}
      <Folge ab={3.8}>
        <rect x="58" y="436" width="44" height="60" rx="5" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <rect x="58" y="436" width="44" height="18" rx="5" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <Unterzeile x={124} y={462} farbe={F.linie}>
          1 Packungsjahr =
        </Unterzeile>
        <Unterzeile x={124} y={492}>
          1 Schachtel am Tag, 1 Jahr lang
        </Unterzeile>
      </Folge>

      <path d="M56 536 L664 536" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />

      {/* CT-Gerät: Ring mit Liege */}
      <Folge ab={4.8}>
        <circle cx="104" cy="624" r="52" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <circle cx="104" cy="624" r="26" fill={F.tief} stroke={F.linie} strokeWidth="3" />
        <path d="M70 640 L196 640" {...KONTUR} strokeWidth="7" />
        <Etikett x={226} y={612} farbe={F.kupferHell}>
          Niedrigdosis-CT
        </Etikett>
        <Unterzeile x={226} y={644}>
          alle 12 Monate, Kassenleistung
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
