import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Drei Größen, drei Wege: sehr klein – meist keine Kontrolle; mittel – CT-Kontrollen nach Plan;
// größer oder auffällig – gleich abklären.

const ZEITEN: { x: number; text: string }[] = [
  { x: 254, text: '3 Monate' },
  { x: 428, text: '6–12 Monate' },
  { x: 608, text: '18–24 Monate' },
];

export default function LungenrundherdKontrolle() {
  return (
    <Zeichnung titel="Drei Lungenrundherde nach Größe: Ein sehr kleiner unter fünf Millimetern braucht meist keine Kontrolle. Ein mittlerer von fünf bis acht Millimetern wird mit dem CT nach drei Monaten, nach sechs bis zwölf Monaten und nach achtzehn bis vierundzwanzig Monaten kontrolliert. Ein Herd über acht Millimeter wird gleich abgeklärt">
      {/* klein */}
      <Folge ab={0.3}>
        <circle cx="110" cy="100" r="9" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <Etikett x={200} y={96}>
          unter 5 mm
        </Etikett>
        <Unterzeile x={200} y={128}>
          meist keine Kontrolle nötig
        </Unterzeile>
      </Folge>

      <path d="M60 190 L660 190" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />

      {/* mittel */}
      <Folge ab={1.3}>
        <circle cx="110" cy="290" r="22" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <Etikett x={200} y={270}>
          5 bis 8 mm
        </Etikett>
        <Unterzeile x={200} y={302}>
          Kontrollen mit dem CT
        </Unterzeile>
      </Folge>
      <Wachsen d="M200 370 L676 370" farbe={F.linie} breite={4} dauer={2.4} ab={2} />
      {ZEITEN.map(({ x, text }, i) => (
        <Folge key={x} ab={2.2 + i * 0.8}>
          <circle cx={x} cy={370} r="11" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <Unterzeile x={x} y={410} anker="middle" farbe={F.linie}>
            {text}
          </Unterzeile>
        </Folge>
      ))}
      <Folge ab={4.8}>
        <Unterzeile x={200} y={462}>
          gleich groß geblieben: Kontrollen enden
        </Unterzeile>
      </Folge>

      <path d="M60 510 L660 510" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />

      {/* größer */}
      <Folge ab={5.6}>
        <circle cx="110" cy="610" r="40" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <path d="M76 588 l-10 -8 M82 642 l-8 10 M146 596 l10 -6" {...KONTUR} strokeWidth="3" />
        <Etikett x={200} y={590} farbe={F.kupferHell}>
          über 8 mm oder auffällig
        </Etikett>
        <Unterzeile x={200} y={622}>
          gleich genauer abklären
        </Unterzeile>
        <Unterzeile x={200} y={652}>
          PET-CT, Gewebeprobe
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
