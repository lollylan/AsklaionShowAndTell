import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Das Bruchrisiko setzt sich aus mehreren Bausteinen zusammen: Knochendichte, Alter, frühere
// Brüche, Stürze, Kortison und Krankheiten. In Bewegung erscheinen die Bausteine nacheinander,
// zuletzt das Bruchrisiko als Ergebnis.

const BAUSTEINE = ['Knochendichte', 'Alter', 'Frühere Brüche', 'Stürze', 'Kortison, Krankheiten'];

export default function KnochendichtemessungRisiko() {
  return (
    <Zeichnung titel="Das Bruchrisiko ergibt sich aus mehreren Bausteinen: Knochendichte, Alter, frühere Brüche, Stürze sowie Kortison und Krankheiten. Das Gesamtbild entscheidet über die Behandlung, nicht der T-Wert allein.">
      <Etikett x={40} y={70}>
        Was alles mitzählt
      </Etikett>

      {BAUSTEINE.map((b, i) => (
        <Folge key={b} ab={0.4 + i * 0.8}>
          <rect
            x="40"
            y={120 + i * 88}
            width="330"
            height="70"
            rx="14"
            fill={i === 0 ? F.petrolHell : F.petrol}
            stroke={F.linie}
            strokeWidth="3"
          />
          <Etikett x={205} y={164 + i * 88} anker="middle">
            {b}
          </Etikett>
        </Folge>
      ))}

      <Folge ab={4.6}>
        <Pfeil d="M388 331 L446 331" farbe={F.kupferHell} breite={8} />
        <circle cx="574" cy="331" r="112" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="8" />
        <Unterzeile x={574} y={316} anker="middle" farbe={F.linie}>
          Ihr
        </Unterzeile>
        <Etikett x={574} y={350} anker="middle" farbe={F.kupferHell}>
          Bruchrisiko
        </Etikett>
      </Folge>

      <Etikett x={360} y={634} anker="middle">
        Das Gesamtbild entscheidet
      </Etikett>
      <Unterzeile x={360} y={668} anker="middle">
        nicht der T-Wert allein
      </Unterzeile>
    </Zeichnung>
  );
}
