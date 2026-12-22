import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const ZEICHEN = ['Bewusstlos gewesen', 'Mehrmals erbrochen', 'Krampfanfall', 'Erinnerungslücke', 'Starker Kopfschmerz', 'Blutverdünner'];

/** Sechs Gründe, nach einem Sturz auf den Kopf ins Krankenhaus zu gehen: die ersten drei mit der 112. */
export default function GehirnerschuetterungKrankenhaus() {
  return (
    <Zeichnung titel="Sechs Gründe, nach einer Kopfverletzung ins Krankenhaus zu gehen: bei Bewusstlosigkeit, mehrmaligem Erbrechen oder Krampfanfall sofort mit der 112, bei Erinnerungslücke, starkem Kopfschmerz oder Blutverdünnern noch am selben Tag. Dort bleibt man oft 24 Stunden zur Beobachtung">
      {ZEICHEN.map((text, i) => (
        <Folge key={text} ab={0.4 + i * 0.4}>
          <circle cx="56" cy={92 + i * 78} r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
          <Etikett x={86} y={101 + i * 78}>
            {text}
          </Etikett>
          {i < 3 && (
            <Etikett x={440} y={101 + i * 78} anker="middle" farbe={F.kupferHell}>
              112
            </Etikett>
          )}
        </Folge>
      ))}

      <Folge ab={3}>
        <Pfeil d="M416 326 L466 326" farbe={F.kupferHell} breite={7} />
        {/* Krankenhaus */}
        <rect x="490" y="190" width="190" height="210" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <rect x="548" y="130" width="74" height="60" rx="6" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <path d="M585 142 L585 178 M567 160 L603 160" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
        {[510, 566, 622].map((x) => (
          <rect key={x} x={x} y="216" width="38" height="38" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        ))}
        {[510, 622].map((x) => (
          <rect key={x} x={x} y="286" width="38" height="38" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        ))}
        <rect x="562" y="320" width="46" height="80" rx="4" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <Etikett x={585} y={446} anker="middle" farbe={F.kupferHell}>
          noch heute
        </Etikett>
        <Unterzeile x={585} y={478} anker="middle">
          ins Krankenhaus
        </Unterzeile>
      </Folge>

      <line x1="40" y1="556" x2="680" y2="556" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Folge ab={3.8}>
        <Etikett x={360} y={612} anker="middle">
          oft 24 Stunden Beobachtung
        </Etikett>
        <Unterzeile x={360} y={648} anker="middle">
          Bild vom Kopf nur, wenn nötig
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
