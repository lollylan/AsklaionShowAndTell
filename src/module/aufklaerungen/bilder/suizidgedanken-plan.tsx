import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Ein Krisenplan als Zettel mit vier Zeilen und den Notfallnummern darunter. Die Zeilen
// erscheinen in Bewegung nacheinander, so wie man den Plan Schritt für Schritt aufschreibt.

const ZEILEN: [string, string][] = [
  ['Warnzeichen', 'woran ich die Krise merke'],
  ['Was mir hilft', 'beruhigt oder lenkt ab'],
  ['Wen ich anrufe', 'Namen und Nummern'],
  ['Sicher machen', 'Gefährliches weg, kein Alkohol'],
];

export default function SuizidgedankenPlan() {
  return (
    <Zeichnung titel="Ein Zettel mit dem persönlichen Krisenplan: Warnzeichen, was mir hilft, wen ich anrufe, die Umgebung sicher machen. Darunter für den Notfall: Telefonseelsorge 0800 111 0 111 und Notruf 112.">
      <rect x="110" y="40" width="500" height="640" rx="14" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <Etikett x={360} y={100} anker="middle" farbe={F.petrolDunkel}>
        Mein Krisenplan
      </Etikett>
      <path d="M150 124 L570 124" stroke={F.petrol} strokeWidth="3" strokeLinecap="round" />

      {ZEILEN.map(([titel, zusatz], i) => {
        const y = 178 + i * 100;
        return (
          <Folge key={titel} ab={0.6 + i * 0.9}>
            <circle cx="170" cy={y + 4} r="16" fill={F.petrol} />
            <path className="zeichnung__aufrecht" d={`M162 ${y + 4} L168 ${y + 10} L179 ${y - 3}`} fill="none" stroke={F.creme} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <Etikett x={204} y={y} farbe={F.tief}>
              {titel}
            </Etikett>
            <Unterzeile x={204} y={y + 32} farbe={F.petrolDunkel}>
              {zusatz}
            </Unterzeile>
          </Folge>
        );
      })}

      <Folge ab={4.4} von={0} dauer={1.2}>
        <rect x="140" y="560" width="440" height="96" rx="12" fill={F.kupfer} />
        <Etikett x={360} y={600} anker="middle" farbe={F.creme}>
          Notfall: 112
        </Etikett>
        <Unterzeile x={360} y={634} anker="middle" farbe={F.creme}>
          Telefonseelsorge 0800 111 0 111
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
