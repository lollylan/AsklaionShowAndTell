import { useEffect, useState } from 'react';
import { Check, Plus, Trash2, TriangleAlert } from 'lucide-react';
import type { Sitzung } from '../kern/sitzung';
import type { Format, Transkript } from './transkription';

const gleich = (a: Format[], b: Format[]) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Einstellungen des Transkriptionsassistenten: die Ausgabeformate der Praxis. Jedes Format ist
 * die Anweisung an das Sprachmodell, wie die Dokumentation aussehen soll – so, wie das eigene
 * Praxisprogramm sie braucht. Gespeichert wird auf dem Server, für alle Zimmer gemeinsam.
 */
export function Formate({ sitzung, transkript }: { sitzung: Sitzung; transkript: Transkript }) {
  const [entwurf, setEntwurf] = useState<Format[]>(transkript.formate);
  const [offen, setOffen] = useState(transkript.formate[0]?.id ?? '');
  const [wartet, setWartet] = useState(false);
  const [gespeichert, setGespeichert] = useState(false);
  const [zuruecksetzen, setZuruecksetzen] = useState(false);
  const geaendert = !gleich(entwurf, transkript.formate);

  // Neuer Stand vom Server (eigenes Speichern oder ein anderes Zimmer): übernehmen, solange
  // hier nichts Ungespeichertes steht.
  useEffect(() => {
    if (wartet) setGespeichert(true);
    if (wartet || !geaendert) {
      setEntwurf(transkript.formate);
      setOffen((alt) => (transkript.formate.some((f) => f.id === alt) ? alt : (transkript.formate[0]?.id ?? '')));
    }
    setWartet(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transkript.formate, transkript.formatFehler]);

  useEffect(() => {
    if (!zuruecksetzen) return;
    const zeit = window.setTimeout(() => setZuruecksetzen(false), 4000);
    return () => window.clearTimeout(zeit);
  }, [zuruecksetzen]);

  const format = entwurf.find((f) => f.id === offen) ?? entwurf[0];
  const aendere = (teil: Partial<Format>) => {
    setGespeichert(false);
    setEntwurf((alt) => alt.map((f) => (f.id === format.id ? { ...f, ...teil } : f)));
  };
  const vollstaendig = entwurf.every((f) => f.name.trim() && f.prompt.trim());

  const neu = () => {
    const id = `format-${Date.now().toString(36)}`;
    setGespeichert(false);
    setEntwurf((alt) => [
      ...alt,
      {
        id,
        name: 'Neues Format',
        prompt:
          'Du bist eine Assistenz für medizinische Dokumentation in einer Hausarztpraxis. Du bekommst das Transkript eines Arzt-Patienten-Gesprächs.\n\nGib es in genau diesem Format wieder:\n\n…\n\nImmer auf Deutsch, nichts erfinden, reiner Text ohne Markdown.',
      },
    ]);
    setOffen(id);
  };

  const loesche = () => {
    setGespeichert(false);
    setEntwurf((alt) => alt.filter((f) => f.id !== format.id));
    setOffen(entwurf.find((f) => f.id !== format.id)?.id ?? '');
  };

  if (!format) return null;

  return (
    <section className="einstellungen" aria-labelledby="einstellungen-formate">
      <h2 id="einstellungen-formate">Ausgabeformate des Transkriptionsassistenten</h2>
      <p className="einstellungen__erklaerung">
        Jedes Format ist die Anweisung an das Sprachmodell, wie die Dokumentation aussehen soll –
        passend zu Ihrem Praxisprogramm. Die Formate gelten für alle Zimmer an diesem Server; welches
        davon ein Rechner benutzt, wählt man oben rechts im aufgeklappten Assistenten.
      </p>

      <div className="formate">
        <div>
          <ul className="formate__liste">
            {entwurf.map((f) => (
              <li key={f.id}>
                <button
                  type="button"
                  className="formate__eintrag"
                  aria-current={f.id === format.id}
                  onClick={() => setOffen(f.id)}
                >
                  {f.name || 'Ohne Namen'}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="knopf formate__neu" onClick={neu} disabled={entwurf.length >= 20}>
            <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
            Neues Format
          </button>
        </div>

        <div>
          <label className="einstellungen__feld">
            <span>Name</span>
            <input value={format.name} maxLength={60} onChange={(e) => aendere({ name: e.target.value })} />
          </label>
          <label className="einstellungen__feld">
            <span>Anweisung an das Sprachmodell (Prompt)</span>
            <textarea
              value={format.prompt}
              maxLength={20000}
              spellCheck={false}
              onChange={(e) => aendere({ prompt: e.target.value })}
            />
          </label>
          <div className="einstellungen__reihe">
            <button
              type="button"
              className="knopf knopf--haupt"
              disabled={!geaendert || !vollstaendig || wartet}
              onClick={() => {
                setWartet(true);
                sitzung.sende({ t: 'transkript-formate-setzen', formate: entwurf });
              }}
            >
              Speichern
            </button>
            {geaendert && (
              <button type="button" className="knopf" onClick={() => setEntwurf(transkript.formate)}>
                Änderungen verwerfen
              </button>
            )}
            {entwurf.length > 1 && (
              <button type="button" className="knopf" onClick={loesche}>
                <Trash2 size={18} strokeWidth={1.75} aria-hidden="true" />
                Format löschen
              </button>
            )}
            {gespeichert && !geaendert && (
              <span className="einstellungen__ok" role="status">
                <Check size={18} strokeWidth={2} aria-hidden="true" />
                Gespeichert
              </span>
            )}
          </div>
          {!vollstaendig && (
            <p className="einstellungen__klein">Jedes Format braucht einen Namen und eine Anweisung.</p>
          )}
          {transkript.formatFehler && (
            <p className="meldung" role="alert">
              <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
              Nicht gespeichert. {transkript.formatFehler}
            </p>
          )}
        </div>
      </div>

      <p className="einstellungen__klein" style={{ marginTop: 24 }}>
        <button
          type="button"
          className="raum__wechsel"
          onClick={() => {
            if (!zuruecksetzen) {
              setZuruecksetzen(true);
              return;
            }
            setZuruecksetzen(false);
            setWartet(true);
            sitzung.sende({ t: 'transkript-formate-setzen', formate: null });
          }}
        >
          {zuruecksetzen ? 'Wirklich alle eigenen Formate ersetzen?' : 'Mitgelieferte Formate wiederherstellen'}
        </button>
      </p>
      {transkript.dienste && (
        <p className="einstellungen__klein" style={{ marginTop: 12 }}>
          Dieser Server erkennt Sprache über <code>{transkript.dienste.erkennung}</code> und schreibt mit
          dem Modell <code>{transkript.dienste.modell}</code> (<code>{transkript.dienste.zusammenfassung}</code>).
          Ändern lässt sich das in <code>einstellungen.json</code> auf dem Server.
        </p>
      )}
    </section>
  );
}
