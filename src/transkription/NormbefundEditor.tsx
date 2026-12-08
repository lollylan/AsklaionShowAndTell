import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Plus, Trash2, TriangleAlert } from 'lucide-react';
import type { Sitzung } from '../kern/sitzung';
import type { Normbefund, Transkript } from './transkription';
import { BILDER, bildVon } from './Normbefunde';

const HOECHSTENS = 24;
const gleich = (a: Normbefund[], b: Normbefund[]) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Einstellungen des Transkriptionsassistenten: die Normalbefunde der Praxis. Je Zeile ein Organ
 * mit Bild, Namen und dem Wortlaut, der beim Anklicken in die Notizen kommt. Gespeichert wird
 * auf dem Server, für alle Zimmer gemeinsam.
 */
export function NormbefundEditor({ sitzung, transkript }: { sitzung: Sitzung; transkript: Transkript }) {
  const [entwurf, setEntwurf] = useState<Normbefund[]>(transkript.normbefunde);
  /** id des Befunds, dessen Bildauswahl offen ist. */
  const [bildwahl, setBildwahl] = useState<string | null>(null);
  const [wartet, setWartet] = useState(false);
  const [gespeichert, setGespeichert] = useState(false);
  const [zuruecksetzen, setZuruecksetzen] = useState(false);
  const geaendert = !gleich(entwurf, transkript.normbefunde);

  // Neuer Stand vom Server (eigenes Speichern oder ein anderes Zimmer): übernehmen, solange
  // hier nichts Ungespeichertes steht.
  useEffect(() => {
    if (wartet) setGespeichert(true);
    if (wartet || !geaendert) setEntwurf(transkript.normbefunde);
    setWartet(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transkript.normbefunde, transkript.normbefundFehler]);

  useEffect(() => {
    if (!zuruecksetzen) return;
    const zeit = window.setTimeout(() => setZuruecksetzen(false), 4000);
    return () => window.clearTimeout(zeit);
  }, [zuruecksetzen]);

  const aendere = (id: string, teil: Partial<Normbefund>) => {
    setGespeichert(false);
    setEntwurf((alt) => alt.map((b) => (b.id === id ? { ...b, ...teil } : b)));
  };
  const verschiebe = (stelle: number, um: -1 | 1) => {
    setGespeichert(false);
    setEntwurf((alt) => {
      const neu = [...alt];
      [neu[stelle], neu[stelle + um]] = [neu[stelle + um], neu[stelle]];
      return neu;
    });
  };
  const vollstaendig = entwurf.every((b) => b.name.trim() && b.text.trim());

  return (
    <section className="einstellungen" aria-labelledby="einstellungen-normbefunde">
      <h2 id="einstellungen-normbefunde">Normalbefunde des Transkriptionsassistenten</h2>
      <p className="einstellungen__erklaerung">
        Die Bilder unter der Steuerung oben rechts: Ein Klick setzt den Wortlaut als Zeile in „Kontext
        und Notizen“, ein zweiter nimmt ihn heraus. Die Liste gilt für alle Zimmer an diesem Server.
      </p>

      <ul className="befundliste">
        {entwurf.map((befund, stelle) => (
          <li key={befund.id} className="befundliste__zeile">
            <button
              type="button"
              className="befundliste__bild"
              aria-expanded={bildwahl === befund.id}
              aria-label={`Bild für ${befund.name || 'diesen Befund'} wählen`}
              title="Bild wählen"
              onClick={() => setBildwahl((alt) => (alt === befund.id ? null : befund.id))}
            >
              {bildVon(befund.bild)}
            </button>
            <input
              className="befundliste__name"
              value={befund.name}
              maxLength={40}
              placeholder="Organ"
              aria-label="Name des Organs"
              onChange={(e) => aendere(befund.id, { name: e.target.value })}
            />
            <input
              className="befundliste__wortlaut"
              value={befund.text}
              maxLength={400}
              placeholder="Wortlaut des unauffälligen Befunds"
              aria-label={`Wortlaut für ${befund.name || 'diesen Befund'}`}
              onChange={(e) => aendere(befund.id, { text: e.target.value })}
            />
            <span className="befundliste__knoepfe">
              <button type="button" title="Nach vorn" disabled={stelle === 0} onClick={() => verschiebe(stelle, -1)}>
                <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
                <span className="nur-vorlesen">{befund.name} nach vorn</span>
              </button>
              <button
                type="button"
                title="Nach hinten"
                disabled={stelle === entwurf.length - 1}
                onClick={() => verschiebe(stelle, 1)}
              >
                <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
                <span className="nur-vorlesen">{befund.name} nach hinten</span>
              </button>
              <button
                type="button"
                title="Löschen"
                onClick={() => {
                  setGespeichert(false);
                  setEntwurf((alt) => alt.filter((b) => b.id !== befund.id));
                }}
              >
                <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
                <span className="nur-vorlesen">{befund.name} löschen</span>
              </button>
            </span>
            {bildwahl === befund.id && (
              <div className="befundliste__bilder" role="group" aria-label="Bild wählen">
                {Object.entries(BILDER).map(([schluessel, { name, bild }]) => (
                  <button
                    key={schluessel}
                    type="button"
                    title={name}
                    aria-label={name}
                    aria-pressed={befund.bild === schluessel}
                    onClick={() => {
                      aendere(befund.id, { bild: schluessel });
                      setBildwahl(null);
                    }}
                  >
                    {bild}
                  </button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="einstellungen__reihe">
        <button
          type="button"
          className="knopf"
          disabled={entwurf.length >= HOECHSTENS}
          onClick={() => {
            const id = `befund-${Date.now().toString(36)}`;
            setGespeichert(false);
            setEntwurf((alt) => [...alt, { id, name: '', bild: 'stethoskop', text: '' }]);
            setBildwahl(id);
          }}
        >
          <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
          Neuer Befund
        </button>
        <button
          type="button"
          className="knopf knopf--haupt"
          disabled={!geaendert || !vollstaendig || wartet}
          onClick={() => {
            setWartet(true);
            setBildwahl(null);
            sitzung.sende({ t: 'transkript-normbefunde-setzen', normbefunde: entwurf });
          }}
        >
          Speichern
        </button>
        {geaendert && (
          <button type="button" className="knopf" onClick={() => setEntwurf(transkript.normbefunde)}>
            Änderungen verwerfen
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
        <p className="einstellungen__klein">Jeder Befund braucht einen Namen und einen Wortlaut.</p>
      )}
      {transkript.normbefundFehler && (
        <p className="meldung" role="alert">
          <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
          Nicht gespeichert. {transkript.normbefundFehler}
        </p>
      )}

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
            sitzung.sende({ t: 'transkript-normbefunde-setzen', normbefunde: null });
          }}
        >
          {zuruecksetzen ? 'Wirklich alle eigenen Befunde ersetzen?' : 'Mitgelieferte Normalbefunde wiederherstellen'}
        </button>
      </p>
    </section>
  );
}
