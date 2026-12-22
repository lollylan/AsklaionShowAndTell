import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Ursachen für Nachtschweiß nach Häufigkeit: Je länger der Balken, desto häufiger. Oben Umgebung
// und Gewohnheiten, dann Hormone, Medikamente, zuletzt Krankheiten.
// In Bewegung wachsen die Balken nacheinander von oben nach unten.

const REIHEN: { titel: string; zeile?: string; laenge: number; farbe: string; text?: string }[] = [
  { titel: 'Umgebung, Gewohnheiten', zeile: 'Wärme, Decke, Alkohol, Stress', laenge: 600, farbe: F.petrolHell },
  { titel: 'Hormone', zeile: 'Wechseljahre, Schilddrüse, Unterzucker', laenge: 420, farbe: F.petrolHell },
  { titel: 'Medikamente', laenge: 290, farbe: F.kupferHell },
  { titel: 'Krankheiten', zeile: 'Infekte, Schlafapnoe, selten Tumor', laenge: 150, farbe: F.kupfer, text: F.kupferHell },
];

export default function NachtschweissUrsachen() {
  return (
    <Zeichnung spiegelbar titel="Ursachen für Nachtschweiß nach Häufigkeit als Balken. Am häufigsten sind Umgebung und Gewohnheiten wie Wärme, dicke Decke, Alkohol und Stress. Es folgen Hormone, also Wechseljahre, Schilddrüse und Unterzucker, dann Medikamente. Am seltensten sind Krankheiten wie Infekte, Schlafapnoe und selten ein Tumor.">
      {REIHEN.map((r, i) => {
        const y = 96 + i * 150;
        return (
          <g key={r.titel}>
            <Folge ab={0.3 + i * 1.2}>
              <Etikett x={60} y={y} farbe={r.text}>
                {r.titel}
              </Etikett>
              {r.zeile && (
                <Unterzeile x={60} y={y + 82}>
                  {r.zeile}
                </Unterzeile>
              )}
            </Folge>
            <Wachsen d={`M60 ${y + 32} L${60 + r.laenge} ${y + 32}`} farbe={r.farbe} breite={28} dauer={1} ab={0.4 + i * 1.2} kappe="butt" />
          </g>
        );
      })}
      <Unterzeile x={660} y={96} anker="end">
        häufig
      </Unterzeile>
      <Unterzeile x={660} y={546} anker="end">
        eher selten
      </Unterzeile>
    </Zeichnung>
  );
}
