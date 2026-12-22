import { Etikett, F, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Skala des T-Werts: bis −1 normal, zwischen −1 und −2,5 vermindert, ab −2,5 Osteoporose.
// In Bewegung wachsen die drei Abschnitte nacheinander von links nach rechts.

/** T-Wert auf die x-Achse: +1 liegt bei 60, −4 bei 660. */
const x = (t: number) => 60 + (1 - t) * 120;
const Y = 330;

export default function KnochendichtemessungTwert() {
  return (
    <Zeichnung
      spiegelbar
      titel="Skala des T-Werts: Werte bis minus 1 sind normal. Zwischen minus 1 und minus 2,5 ist die Knochendichte vermindert. Ab minus 2,5 spricht man von Osteoporose."
    >
      <Etikett x={40} y={70}>
        Der T-Wert
      </Etikett>
      <Unterzeile x={40} y={102}>
        Vergleich mit jungen, gesunden Erwachsenen
      </Unterzeile>

      <Wachsen d={`M${x(1)} ${Y} L${x(-1)} ${Y}`} farbe={F.petrolHell} breite={64} dauer={1} ab={0.4} kappe="butt" />
      <Wachsen d={`M${x(-1)} ${Y} L${x(-2.5)} ${Y}`} farbe={F.kupferHell} breite={64} dauer={1} ab={1.6} kappe="butt" />
      <Wachsen d={`M${x(-2.5)} ${Y} L${x(-4)} ${Y}`} farbe={F.kupfer} breite={64} dauer={1} ab={2.8} kappe="butt" />
      <rect x={x(1)} y={Y - 32} width="600" height="64" rx="4" fill="none" stroke={F.linie} strokeWidth="4" />

      {/* Grenzen */}
      <path d={`M${x(-1)} ${Y - 46} L${x(-1)} ${Y + 46} M${x(-2.5)} ${Y - 46} L${x(-2.5)} ${Y + 46}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <Etikett x={x(-1)} y={Y + 84} anker="middle">
        −1
      </Etikett>
      <Etikett x={x(-2.5)} y={Y + 84} anker="middle">
        −2,5
      </Etikett>
      <Unterzeile x={x(0)} y={Y + 82} anker="middle">
        0
      </Unterzeile>
      <path d={`M${x(0)} ${Y + 32} L${x(0)} ${Y + 46}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      <Etikett x={x(0)} y={Y - 92} anker="middle">
        Normal
      </Etikett>
      <Etikett x={x(-1.75)} y={Y - 92} anker="middle">
        Vermindert
      </Etikett>
      <Unterzeile x={x(-1.75)} y={Y - 60} anker="middle">
        Vorstufe
      </Unterzeile>
      <Etikett x={x(-4)} y={Y - 92} anker="end" farbe={F.kupferHell}>
        Osteoporose
      </Etikett>

      <Etikett x={360} y={560} anker="middle">
        Je niedriger, desto weniger dicht
      </Etikett>
      <Unterzeile x={360} y={596} anker="middle">
        Der Wert allein entscheidet nicht über die Behandlung
      </Unterzeile>
    </Zeichnung>
  );
}
