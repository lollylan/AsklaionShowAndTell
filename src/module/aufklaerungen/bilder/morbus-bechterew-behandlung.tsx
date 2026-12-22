import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Behandlung in Stufen: unten als breite Grundlage die tägliche Bewegung, darüber
// entzündungshemmende Schmerzmittel, dann Biologika, zuletzt JAK-Hemmer. In Bewegung bauen
// sich die Stufen von unten nach oben auf.

const STUFEN = [
  { y: 520, x: 60, b: 600, farbe: F.petrolHell, titel: 'Bewegung und Krankengymnastik', unter: 'jeden Tag, die Grundlage für alle' },
  { y: 390, x: 110, b: 500, farbe: F.petrol, titel: 'Entzündungshemmer', unter: 'Schmerzmittel, oft mit Magenschutz' },
  { y: 260, x: 160, b: 400, farbe: F.petrolDunkel, titel: 'Biologika', unter: 'als Spritze, vom Rheumatologen' },
  { y: 130, x: 210, b: 300, farbe: F.kupfer, titel: 'JAK-Hemmer', unter: 'als Tablette' },
];

export default function MorbusBechterewBehandlung() {
  return (
    <Zeichnung titel="Behandlung in Stufen: Die Grundlage ist tägliche Bewegung und Krankengymnastik. Darauf folgen entzündungshemmende Schmerzmittel. Reichen sie nicht, kommen Biologika als Spritze dazu, als weitere Möglichkeit JAK-Hemmer als Tablette.">
      <Etikett x={360} y={70} anker="middle">
        Schritt für Schritt
      </Etikett>
      <Unterzeile x={360} y={100} anker="middle">
        die nächste Stufe nur, wenn es nötig ist
      </Unterzeile>
      {STUFEN.map((s, i) => (
        <Folge key={s.y} ab={0.4 + i * 1.1} von={0.12}>
          <rect x={s.x} y={s.y} width={s.b} height="114" rx="14" fill={s.farbe} stroke={F.linie} strokeWidth="4" />
          <Etikett x={360} y={s.y + 52} anker="middle">
            {s.titel}
          </Etikett>
          <Unterzeile x={360} y={s.y + 86} anker="middle" farbe={F.linie}>
            {s.unter}
          </Unterzeile>
        </Folge>
      ))}
      <Unterzeile x={360} y={680} anker="middle" farbe={F.kupferHell}>
        Rauchstopp hilft auf jeder Stufe
      </Unterzeile>
    </Zeichnung>
  );
}
