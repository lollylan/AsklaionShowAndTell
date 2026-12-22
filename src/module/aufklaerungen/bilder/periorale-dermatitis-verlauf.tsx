import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Verlauf unter der Nulltherapie: Am Anfang wird der Ausschlag oft erst stärker, nach etwa drei
// Wochen bessert er sich, nach sechs bis zwölf Wochen ist er meist abgeheilt. In Bewegung
// zeichnet sich die Kurve von links nach rechts.

const KURVE = 'M90 392 C100 330 115 272 135 272 C165 272 190 410 225 430 C280 460 320 504 360 512 C450 530 560 536 630 536';

export default function PerioraleDermatitisVerlauf() {
  return (
    <Zeichnung titel="Kurve über zwölf Wochen ohne Cremes: Der Ausschlag wird zuerst oft stärker, bessert sich nach etwa drei Wochen und ist nach sechs bis zwölf Wochen meist abgeheilt">
      <Etikett x={60} y={76}>
        Alles weglassen
      </Etikett>
      <Unterzeile x={60} y={108}>
        nur lauwarmes Wasser
      </Unterzeile>

      {/* Zeitraum, in dem es meist abgeheilt ist */}
      <rect x="360" y="170" width="270" height="372" rx="14" fill={F.petrolDunkel} opacity="0.7" />

      {/* Achsen */}
      <path d="M90 170 L90 542 L664 542" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[90, 225, 360, 630].map((x) => (
        <path key={x} d={`M${x} 542 L${x} 556`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      ))}
      <Unterzeile x={90} y={588} anker="middle">
        Start
      </Unterzeile>
      <Unterzeile x={225} y={588} anker="middle">
        3 Wochen
      </Unterzeile>
      <Unterzeile x={360} y={588} anker="middle">
        6
      </Unterzeile>
      <Unterzeile x={630} y={588} anker="middle">
        12 Wochen
      </Unterzeile>

      <Wachsen d={KURVE} farbe={F.kupfer} breite={7} dauer={5} ab={0.5} />
      <circle cx="90" cy="392" r="9" fill={F.linie} />

      <Folge ab={1.2}>
        <Etikett x={118} y={228} farbe={F.kupferHell}>
          Erst oft schlimmer
        </Etikett>
      </Folge>

      <Folge ab={2.6}>
        <circle cx="225" cy="430" r="9" fill={F.linie} />
        <Etikett x={232} y={352}>
          Besserung
        </Etikett>
        <Unterzeile x={232} y={382}>
          nach etwa 3 Wochen
        </Unterzeile>
        <Zeiger von={[240, 392]} nach={[225, 430]} />
      </Folge>

      <Folge ab={4.4}>
        <Etikett x={495} y={452} anker="middle">
          6 bis 12 Wochen
        </Etikett>
        <Unterzeile x={495} y={482} anker="middle">
          meist abgeheilt
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={660} anker="middle">
        Durchhalten lohnt sich – nicht wieder cremen
      </Unterzeile>
    </Zeichnung>
  );
}
