import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Roehrchen } from './mann-teile';

const BESCHWERDEN: { text: string; wichtig: boolean }[] = [
  { text: 'weniger Lust', wichtig: true },
  { text: 'Erektion schwächer', wichtig: true },
  { text: 'müde, wenig Antrieb', wichtig: false },
  { text: 'weniger Kraft', wichtig: false },
];

/** Zwei Dinge müssen zusammenkommen: Beschwerden und ein wiederholt niedriger Blutwert. */
export default function Testosteronmangel() {
  return (
    <Zeichnung titel="Ein Testosteronmangel liegt nur vor, wenn zwei Dinge zusammenkommen. Links die Beschwerden: weniger Lust, schwächere Erektion, Müdigkeit, weniger Kraft. Rechts der Blutwert: zweimal niedrig gemessen. Beides zusammen ergibt den Testosteronmangel">
      <rect x="40" y="50" width="280" height="350" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <Etikett x={180} y={104} anker="middle">
        Beschwerden
      </Etikett>
      {BESCHWERDEN.map((b, i) => (
        <g key={b.text}>
          <circle cx="76" cy={166 + i * 56} r="8" fill={b.wichtig ? F.kupfer : F.leise} />
          <Unterzeile x={98} y={174 + i * 56} farbe={b.wichtig ? F.kupferHell : F.linie}>
            {b.text}
          </Unterzeile>
        </g>
      ))}

      <Folge ab={1}>
        <path d="M360 205 L360 245 M340 225 L380 225" stroke={F.linie} strokeWidth="7" strokeLinecap="round" />
      </Folge>

      <Folge ab={1.6}>
        <rect x="400" y="50" width="280" height="350" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Etikett x={540} y={104} anker="middle">
          Blutwert niedrig
        </Etikett>
        <g transform="translate(504 232) scale(1.3)">
          <Roehrchen />
        </g>
        <g transform="translate(576 232) scale(1.3)">
          <Roehrchen />
        </g>
        <Unterzeile x={540} y={364} anker="middle">
          zweimal gemessen
        </Unterzeile>
      </Folge>

      <Folge ab={2.8}>
        <Pfeil d="M180 412 L280 500" farbe={F.leise} />
        <Pfeil d="M540 412 L440 500" farbe={F.leise} />
        <rect x="120" y="520" width="480" height="130" rx="26" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={360} y={574} anker="middle" farbe={F.kupferHell}>
          Testosteronmangel
        </Etikett>
        <Unterzeile x={360} y={612} anker="middle" farbe={F.linie}>
          nur wenn beides zusammenkommt
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
