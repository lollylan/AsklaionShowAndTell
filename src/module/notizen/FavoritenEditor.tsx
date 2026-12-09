import './favoriten.css';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Plus, Trash2, TriangleAlert } from 'lucide-react';
import type { Sitzung } from '../../kern/sitzung';
import { EINHEITEN, ZEITEN, type Dosis } from './daten';
import {
  HOECHSTENS_GRUPPEN,
  HOECHSTENS_JE_GRUPPE,
  leererFavorit,
  neueId,
  speichereFavoriten,
  useFavoriten,
  type Favorit,
  type FavoritenGruppe,
} from './favoriten';

const gleich = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function tausche<T>(liste: T[], stelle: number, um: -1 | 1): T[] {
  const neu = [...liste];
  [neu[stelle], neu[stelle + um]] = [neu[stelle + um], neu[stelle]];
  return neu;
}

/**
 * Einstellungen → Medikamentenfavoriten: Gruppen anlegen und darunter die bevorzugten
 * Medikamente mit Stärke, Dosierung, Grund und Hinweis. Gespeichert auf dem Server, für alle
 * Zimmer gemeinsam; in der Medikationsänderung erscheinen sie als aufklappbare Gruppen.
 */
export function FavoritenEditor({ sitzung }: { sitzung: Sitzung }) {
  const stand = useFavoriten();
  const [entwurf, setEntwurf] = useState<FavoritenGruppe[]>(stand.gruppen);
  const [wartet, setWartet] = useState(false);
  const [gespeichert, setGespeichert] = useState(false);
  const [zuruecksetzen, setZuruecksetzen] = useState(false);
  const geaendert = !gleich(entwurf, stand.gruppen);
  const geaendertRef = useRef(geaendert);
  geaendertRef.current = geaendert;

  // Neuer Stand vom Server (eigenes Speichern oder ein anderes Zimmer): übernehmen, solange
  // hier nichts Ungespeichertes steht.
  useEffect(() => {
    if (wartet) setGespeichert(true);
    if (wartet || !geaendertRef.current) setEntwurf(stand.gruppen);
    setWartet(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stand.fassung]);

  useEffect(() => {
    if (!zuruecksetzen) return;
    const zeit = window.setTimeout(() => setZuruecksetzen(false), 4000);
    return () => window.clearTimeout(zeit);
  }, [zuruecksetzen]);

  const aendere = (neu: (alt: FavoritenGruppe[]) => FavoritenGruppe[]) => {
    setGespeichert(false);
    setEntwurf(neu);
  };
  const aendereGruppe = (id: string, teil: (g: FavoritenGruppe) => FavoritenGruppe) =>
    aendere((alt) => alt.map((g) => (g.id === id ? teil(g) : g)));

  const vollstaendig = entwurf.every((g) => g.titel.trim() && g.medikamente.every((m) => m.name.trim()));

  if (!stand.amServer) {
    return (
      <section className="einstellungen" aria-labelledby="einstellungen-favoriten">
        <h2 id="einstellungen-favoriten">Medikamentenfavoriten</h2>
        <p className="einstellungen__erklaerung">
          Die Favoriten liegen auf dem Server. Gerade besteht keine Verbindung; sobald sie steht,
          lassen sie sich hier bearbeiten.
        </p>
      </section>
    );
  }

  return (
    <section className="einstellungen favoriten" aria-labelledby="einstellungen-favoriten">
      <h2 id="einstellungen-favoriten">Medikamentenfavoriten</h2>
      <p className="einstellungen__erklaerung">
        Häufig verordnete Medikamente mit fertiger Dosierung, nach Gruppen geordnet. In „Freitext und
        Medikation“ → Medikationsänderung lassen sich die Gruppen aufklappen; ein Haken setzt das
        Medikament als „Neu ansetzen“ in den Plan. Die Liste gilt für alle Zimmer an diesem Server.
        {stand.vorgabe && ' Gerade gilt die mitgelieferte Liste.'}
      </p>

      <div className="favoriten__gruppen">
        {entwurf.map((gruppe, gi) => (
          <fieldset key={gruppe.id} className="favoriten__gruppe">
            <legend className="nur-vorlesen">Gruppe {gruppe.titel || gi + 1}</legend>
            <div className="favoriten__kopf">
              <input
                className="favoriten__titel"
                value={gruppe.titel}
                maxLength={80}
                placeholder="Überbegriff, z. B. Grippaler Infekt"
                aria-label="Name der Gruppe"
                onChange={(e) => aendereGruppe(gruppe.id, (g) => ({ ...g, titel: e.target.value }))}
              />
              <Knoepfe
                name={gruppe.titel || 'Gruppe'}
                hoch={gi > 0 ? () => aendere((alt) => tausche(alt, gi, -1)) : undefined}
                runter={gi < entwurf.length - 1 ? () => aendere((alt) => tausche(alt, gi, 1)) : undefined}
                loesche={() => aendere((alt) => alt.filter((g) => g.id !== gruppe.id))}
              />
            </div>

            <ol className="favoriten__liste">
              {gruppe.medikamente.map((m, mi) => (
                <li key={m.id}>
                  <FavoritZeile
                    favorit={m}
                    setze={(teil) =>
                      aendereGruppe(gruppe.id, (g) => ({
                        ...g,
                        medikamente: g.medikamente.map((x) => (x.id === m.id ? { ...x, ...teil } : x)),
                      }))
                    }
                    hoch={
                      mi > 0
                        ? () => aendereGruppe(gruppe.id, (g) => ({ ...g, medikamente: tausche(g.medikamente, mi, -1) }))
                        : undefined
                    }
                    runter={
                      mi < gruppe.medikamente.length - 1
                        ? () => aendereGruppe(gruppe.id, (g) => ({ ...g, medikamente: tausche(g.medikamente, mi, 1) }))
                        : undefined
                    }
                    loesche={() =>
                      aendereGruppe(gruppe.id, (g) => ({
                        ...g,
                        medikamente: g.medikamente.filter((x) => x.id !== m.id),
                      }))
                    }
                  />
                </li>
              ))}
            </ol>

            <button
              type="button"
              className="knopf"
              disabled={gruppe.medikamente.length >= HOECHSTENS_JE_GRUPPE}
              onClick={() =>
                aendereGruppe(gruppe.id, (g) => ({ ...g, medikamente: [...g.medikamente, leererFavorit()] }))
              }
            >
              <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
              Medikament in „{gruppe.titel || 'dieser Gruppe'}“
            </button>
          </fieldset>
        ))}
      </div>

      <datalist id="favoriten-einheiten">
        {[...EINHEITEN, 'Brausetablette', 'Dragee'].map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>

      <div className="einstellungen__reihe">
        <button
          type="button"
          className="knopf"
          disabled={entwurf.length >= HOECHSTENS_GRUPPEN}
          onClick={() => aendere((alt) => [...alt, { id: neueId('gruppe'), titel: '', medikamente: [leererFavorit()] }])}
        >
          <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
          Neue Gruppe
        </button>
        <button
          type="button"
          className="knopf knopf--haupt"
          disabled={!geaendert || !vollstaendig || wartet}
          onClick={() => {
            setWartet(true);
            speichereFavoriten(sitzung, entwurf);
          }}
        >
          Speichern
        </button>
        {geaendert && (
          <button type="button" className="knopf" onClick={() => setEntwurf(stand.gruppen)}>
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
        <p className="einstellungen__klein">Jede Gruppe braucht einen Namen, jedes Medikament auch.</p>
      )}
      {stand.fehler && (
        <p className="meldung" role="alert">
          <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
          Nicht gespeichert. {stand.fehler}
        </p>
      )}

      {!stand.vorgabe && (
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
              speichereFavoriten(sitzung, null);
            }}
          >
            {zuruecksetzen ? 'Wirklich die eigene Liste ersetzen?' : 'Mitgelieferte Favoriten wiederherstellen'}
          </button>
        </p>
      )}
    </section>
  );
}

function FavoritZeile({
  favorit: m,
  setze,
  hoch,
  runter,
  loesche,
}: {
  favorit: Favorit;
  setze: (teil: Partial<Favorit>) => void;
  hoch?: () => void;
  runter?: () => void;
  loesche: () => void;
}) {
  const setzeDosis = (teil: Partial<Dosis>) => setze({ dosis: { ...m.dosis, ...teil } });
  const name = m.name || 'Medikament';
  return (
    <div className="favoriten__med">
      <div className="favoriten__reihe">
      <input
        className="favoriten__name"
        value={m.name}
        maxLength={120}
        placeholder="Medikament"
        aria-label="Medikament"
        onChange={(e) => setze({ name: e.target.value })}
      />
      <input
        className="favoriten__staerke"
        value={m.staerke}
        maxLength={40}
        placeholder="Stärke"
        aria-label={`Stärke von ${name}`}
        onChange={(e) => setze({ staerke: e.target.value })}
      />
      <Knoepfe name={name} hoch={hoch} runter={runter} loesche={loesche} />
      </div>

      <div className="favoriten__reihe">
      <span className="favoriten__schema" role="group" aria-label={`Dosierung von ${name}`}>
        {ZEITEN.map((zeit, i) => (
          <input
            key={zeit}
            value={m.dosis.schema[i]}
            maxLength={10}
            placeholder="0"
            title={zeit}
            aria-label={zeit}
            onChange={(e) => {
              const schema = [...m.dosis.schema] as Dosis['schema'];
              schema[i] = e.target.value;
              setzeDosis({ schema });
            }}
          />
        ))}
      </span>
      <input
        className="favoriten__einheit"
        value={m.einheit}
        maxLength={40}
        list="favoriten-einheiten"
        placeholder="Einheit"
        aria-label={`Einheit von ${name}`}
        onChange={(e) => setze({ einheit: e.target.value })}
      />
      <input
        className="favoriten__frei"
        value={m.dosis.frei}
        maxLength={120}
        placeholder="oder frei, z. B. bis 4× täglich bei Bedarf"
        aria-label={`Dosierung von ${name} als Text`}
        onChange={(e) => setzeDosis({ frei: e.target.value })}
      />
      </div>

      <div className="favoriten__reihe">
      <input
        className="favoriten__grund"
        value={m.grund}
        maxLength={120}
        placeholder="Wofür, z. B. Schmerzen und Fieber"
        aria-label={`Wofür ${name}`}
        onChange={(e) => setze({ grund: e.target.value })}
      />
      <input
        className="favoriten__hinweis"
        value={m.hinweis}
        maxLength={300}
        placeholder="Hinweis, z. B. für 5 Tage"
        aria-label={`Hinweis zu ${name}`}
        onChange={(e) => setze({ hinweis: e.target.value })}
      />
      </div>
    </div>
  );
}

function Knoepfe({
  name,
  hoch,
  runter,
  loesche,
}: {
  name: string;
  hoch?: () => void;
  runter?: () => void;
  loesche: () => void;
}) {
  return (
    <span className="favoriten__knoepfe">
      <button type="button" title="Nach oben" disabled={!hoch} onClick={hoch}>
        <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
        <span className="nur-vorlesen">{name} nach oben</span>
      </button>
      <button type="button" title="Nach unten" disabled={!runter} onClick={runter}>
        <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
        <span className="nur-vorlesen">{name} nach unten</span>
      </button>
      <button type="button" title="Löschen" onClick={loesche}>
        <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
        <span className="nur-vorlesen">{name} löschen</span>
      </button>
    </span>
  );
}
