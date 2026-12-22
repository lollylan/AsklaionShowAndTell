import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Normale Stichreaktion und bakterielle Entzündung im Vergleich, zwei Unterarme übereinander.
// Oben: kleine Rötung, die von selbst zurückgeht. Unten: Rötung wird größer, ein roter Streifen
// zieht den Arm hinauf. In Bewegung breitet sich unten die Rötung aus, dann wächst der Streifen.

function Arm({ y }: { y: number }) {
  return <rect x="80" y={y} width="560" height="100" rx="50" fill={F.creme} stroke={F.linie} strokeWidth="4" />;
}

export default function InsektensticheEntzuendung() {
  return (
    <Zeichnung titel="Vergleich am Unterarm: Die normale Reaktion auf einen Stich ist eine kleine juckende Rötung für ein bis zwei Tage. Bei einer Entzündung wird die Rötung nach einigen Tagen größer, warm, hart und schmerzhaft, ein roter Streifen, Eiter oder Fieber können dazukommen – dann am selben Tag zum Arzt.">
      <Etikett x={80} y={96}>
        Normale Reaktion
      </Etikett>
      <Unterzeile x={640} y={96} anker="end">
        1 bis 2 Tage
      </Unterzeile>
      <Arm y={120} />
      <circle cx="220" cy="170" r="26" fill={F.kupferHell} />
      <circle cx="220" cy="170" r="5" fill={F.kupfer} />
      <Unterzeile x={80} y={258}>
        juckt, wird von selbst kleiner
      </Unterzeile>

      <Etikett x={80} y={356} farbe={F.kupferHell}>
        Entzündet
      </Etikett>
      <Unterzeile x={640} y={356} anker="end">
        nach einigen Tagen
      </Unterzeile>
      <Arm y={380} />
      <circle cx="220" cy="430" r="26" fill={F.kupferHell} />
      <Folge ab={1.2} von={0} dauer={1.6}>
        <ellipse cx="220" cy="430" rx="104" ry="44" fill={F.kupfer} opacity="0.85" />
      </Folge>
      <circle cx="220" cy="430" r="8" fill={F.creme} stroke={F.kupfer} strokeWidth="3" />
      <Wachsen d="M326 428 C420 418 520 432 622 424" farbe={F.kupfer} breite={9} dauer={2} ab={2.8} />

      <Zeiger von={[220, 530]} nach={[220, 462]} />
      <Etikett x={220} y={562} anker="middle">
        Rötung wächst
      </Etikett>
      <Unterzeile x={220} y={592} anker="middle">
        warm, hart, schmerzt
      </Unterzeile>
      <Zeiger von={[500, 530]} nach={[500, 430]} />
      <Etikett x={500} y={562} anker="middle">
        roter Streifen
      </Etikett>
      <Unterzeile x={500} y={592} anker="middle">
        Eiter oder Fieber
      </Unterzeile>

      <Etikett x={360} y={676} anker="middle" farbe={F.kupferHell}>
        Dann am selben Tag zum Arzt
      </Etikett>
    </Zeichnung>
  );
}
