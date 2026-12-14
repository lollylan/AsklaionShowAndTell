import './handzettel.css';
import { findeTest } from './daten';

/**
 * Druckfassung je Test. Das Amsler-Gitter kommt in Originalgröße (10 × 10 cm, aus 30 cm Abstand
 * je Kästchen ein Grad) zur Selbstkontrolle mit. Ergebnisse stehen nicht darauf.
 */
export function Handzettel({ id }: { id: string }) {
  const test = findeTest(id.split('@')[0]);
  if (!test) return null;

  switch (test.id) {
    case 'amsler':
      return (
        <div className="test-zettel">
          <h3>Amsler-Gitter zur Selbstkontrolle</h3>
          <div className="test-zettel__amsler">
            <svg viewBox="0 0 100 100" width="100mm" height="100mm" aria-label="Amsler-Gitter">
              <rect width="100" height="100" fill="#fff" stroke="#000" strokeWidth="0.4" />
              <g stroke="#000" strokeWidth="0.25">
                {Array.from({ length: 19 }, (_, i) => (i + 1) * 5).map((v) => (
                  <g key={v}>
                    <line x1={0} x2={100} y1={v} y2={v} />
                    <line y1={0} y2={100} x1={v} x2={v} />
                  </g>
                ))}
              </g>
              <circle cx="50" cy="50" r="1.2" fill="#000" />
            </svg>
            <ol>
              <li>Einmal in der Woche, bei gutem Licht, mit Lesebrille.</li>
              <li>Das Blatt etwa 30 cm vor die Augen halten.</li>
              <li>Ein Auge abdecken und auf den Punkt in der Mitte schauen.</li>
              <li>Sind alle Linien gerade und alle Kästchen gleich? Dann das andere Auge.</li>
            </ol>
          </div>
          <p>
            <strong>{test.hinweis}</strong>
          </p>
        </div>
      );
    case 'farbsehen':
      return (
        <div className="test-zettel">
          <h3>Farbsehtest</h3>
          <ul>
            <li>Eine Rot-Grün-Schwäche ist häufig: Etwa jeder zwölfte Mann und jede zweihundertste Frau hat sie, meist von Geburt an.</li>
            <li>Sie lässt sich nicht behandeln, stört im Alltag aber selten.</li>
            <li>Wichtig ist sie für manche Berufe, etwa im Verkehr oder in der Elektrotechnik. Genau misst das der Augenarzt.</li>
          </ul>
          <p>{test.hinweis}</p>
        </div>
      );
    case 'sehschaerfe':
      return (
        <div className="test-zettel">
          <h3>Sehtest</h3>
          <ul>
            <li>Sehen Sie in der Ferne unscharf, kann eine neue Brille helfen.</li>
            <li>Plötzlich schlechteres Sehen, Schatten oder Blitze vor dem Auge: bitte noch am selben Tag zum Augenarzt.</li>
          </ul>
          <p>{test.hinweis}</p>
        </div>
      );
    case 'uhrentest':
      return (
        <div className="test-zettel">
          <h3>Uhrentest</h3>
          <ul>
            <li>Der Uhrentest prüft in wenigen Minuten Gedächtnis, Planung und räumliches Denken.</li>
            <li>Ein auffälliges Ergebnis ist noch keine Diagnose. Viele Ursachen lassen sich behandeln, etwa Schilddrüse, Vitaminmangel, Medikamente oder Niedergeschlagenheit.</li>
            <li>Wir besprechen mit Ihnen, ob weitere Untersuchungen sinnvoll sind.</li>
          </ul>
        </div>
      );
    case 'phq9':
      return (
        <div className="test-zettel">
          <h3>Fragebogen zur Stimmung</h3>
          <ul>
            <li>Niedergeschlagenheit ist häufig und gut behandelbar, zum Beispiel mit Gesprächen, Bewegung oder Medikamenten.</li>
            <li>Wenn es Ihnen schlechter geht, melden Sie sich bitte bei uns.</li>
          </ul>
          <p>
            <strong>Hilfe in einer Krise, Tag und Nacht:</strong> Telefonseelsorge{' '}
            <span data-nicht-uebersetzen="">0800 111 0 111</span> oder{' '}
            <span data-nicht-uebersetzen="">0800 111 0 222</span> (kostenlos). Im Notfall: 112.
          </p>
        </div>
      );
  }
}
