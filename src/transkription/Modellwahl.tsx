import { useEffect, useState } from 'react';
import { Check, RefreshCw, TriangleAlert } from 'lucide-react';
import type { Sitzung } from '../kern/sitzung';
import type { Transkript } from './transkription';

/**
 * Einstellungen des Transkriptionsassistenten: mit welchem Sprachmodell die Dokumentation
 * geschrieben wird. Zur Wahl stehen die Modelle, die auf dem Ollama-Server installiert sind.
 * Gespeichert wird auf dem Server (transkription-modell.json), für alle Zimmer gemeinsam;
 * ohne Wahl gilt das Modell aus einstellungen.json.
 */
export function Modellwahl({ sitzung, transkript }: { sitzung: Sitzung; transkript: Transkript }) {
  const [wartet, setWartet] = useState(false);
  const [gespeichert, setGespeichert] = useState(false);
  const [laedt, setLaedt] = useState(true);
  const dienste = transkript.dienste;
  const aktuell = dienste?.modell ?? '';
  const vorgabe = dienste?.vorgabe ?? aktuell;

  const holeListe = () => {
    setLaedt(true);
    sitzung.sende({ t: 'transkript-modelle-holen' });
  };

  useEffect(holeListe, [sitzung]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setLaedt(false);
  }, [transkript.modelleSeit]);

  // Neuer Stand vom Server: eigenes Umstellen bestätigt (oder ein anderes Zimmer hat gewählt).
  useEffect(() => {
    if (wartet) setGespeichert(true);
    setWartet(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aktuell, transkript.modellFehler]);

  useEffect(() => {
    if (!gespeichert) return;
    const zeit = window.setTimeout(() => setGespeichert(false), 4000);
    return () => window.clearTimeout(zeit);
  }, [gespeichert]);

  if (!dienste) return null;

  const modelle = transkript.modelle ?? [];
  const fehltInListe = aktuell && !modelle.some((m) => m.name === aktuell);
  const waehle = (name: string | null) => {
    setGespeichert(false);
    setWartet(true);
    sitzung.sende({ t: 'transkript-modell-setzen', modell: name });
  };

  return (
    <section className="einstellungen" aria-labelledby="einstellungen-modell">
      <h2 id="einstellungen-modell">Sprachmodell des Transkriptionsassistenten</h2>
      <p className="einstellungen__erklaerung">
        Mit diesem Modell schreibt der Assistent aus dem Transkript die Dokumentation. Zur Wahl stehen
        die Modelle, die auf dem Ollama-Server installiert sind. Größere Modelle schreiben meist
        genauer, brauchen aber mehr Zeit und Arbeitsspeicher. Die Wahl gilt für alle Zimmer an diesem
        Server und ab der nächsten Dokumentation.
      </p>

      <label className="einstellungen__feld">
        <span>Modell</span>
        <select value={aktuell} disabled={wartet} onChange={(e) => waehle(e.target.value)}>
          {fehltInListe && (
            <option value={aktuell}>
              {aktuell}
              {transkript.modelle ? ' (auf dem Server nicht gefunden)' : ''}
            </option>
          )}
          {modelle.map((m) => (
            <option key={m.name} value={m.name}>
              {m.name}
              {m.groesse ? ` – ${m.groesse}` : ''}
              {m.name === vorgabe ? ' (Vorgabe)' : ''}
            </option>
          ))}
        </select>
      </label>

      <div className="einstellungen__reihe">
        <button type="button" className="knopf" onClick={holeListe} disabled={laedt}>
          <RefreshCw size={18} strokeWidth={1.75} aria-hidden="true" />
          Liste neu laden
        </button>
        {aktuell !== vorgabe && (
          <button type="button" className="knopf" onClick={() => waehle(null)} disabled={wartet}>
            Zurück zur Vorgabe ({vorgabe})
          </button>
        )}
        {gespeichert && (
          <span className="einstellungen__ok" role="status">
            <Check size={18} strokeWidth={2} aria-hidden="true" />
            Gespeichert
          </span>
        )}
      </div>

      {transkript.modelle === null && !laedt && (
        <p className="meldung" role="alert">
          <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
          Der Sprachmodell-Server antwortet nicht ({dienste.zusammenfassung}). Läuft Ollama?
        </p>
      )}
      {transkript.modelle && transkript.modelle.length === 0 && (
        <p className="einstellungen__klein">
          Auf dem Server ist kein Modell installiert. Eins holen: <code>ollama pull gemma4:12b</code>
        </p>
      )}
      {transkript.modellFehler && (
        <p className="meldung" role="alert">
          <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
          Nicht gespeichert. {transkript.modellFehler}
        </p>
      )}

      <p className="einstellungen__klein" style={{ marginTop: 12 }}>
        Dieser Server erkennt Sprache über <code>{dienste.erkennung}</code> und schreibt über{' '}
        <code>{dienste.zusammenfassung}</code>. Adressen, Kontextlänge und Vorgabemodell stehen in{' '}
        <code>einstellungen.json</code> auf dem Server.
      </p>
    </section>
  );
}
