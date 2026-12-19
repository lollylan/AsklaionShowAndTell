import { Bildvorlage, Hinweis, Uebungsbild } from './figur';

// Generiertes Bild (kie.ai, Nano Banana 2, 19.12.2026) im Stil der übrigen Übungsbilder:
// Stand auf einem Bein, der andere Fuß ist angehoben, eine Hand liegt leicht auf der Stuhllehne.

export default function Einbeinstand() {
  return (
    <Uebungsbild titel="Einbeinstand: Auf einem Bein stehen, den anderen Fuß anheben und eine Hand leicht auf eine Stuhllehne legen.">
      <Bildvorlage datei="einbeinstand.jpg">
        <Hinweis x={300} y={405} anker="end">
          Fuß anheben
        </Hinweis>
        <Hinweis x={530} y={215}>
          leicht festhalten
        </Hinweis>
      </Bildvorlage>
    </Uebungsbild>
  );
}
