import { useId, useMemo, useState } from 'react';
import { alleModule, zusatzfunktionen, zuschaltbareModule, type Zusatzfunktion } from '../kern/register';
import { istModulAn, setzeModulAn, useModulAn, useZuschaltung } from '../kern/zuschaltung';
import { IST_DEMO } from '../kern/pfad';
import type { Sitzung } from '../kern/sitzung';
import { Formate } from '../transkription/Formate';
import { Modellwahl } from '../transkription/Modellwahl';
import { NormbefundEditor } from '../transkription/NormbefundEditor';
import { TRANSKRIPTION } from '../transkription/funktion';
import type { Transkript } from '../transkription/transkription';
import { Mikrofonwahl } from './Mikrofonwahl';
import { FavoritenEditor } from '../module/notizen/FavoritenEditor';

type Bereich = 'module' | 'audio' | 'transkription' | 'favoriten';

// Audio, Transkriptionsassistent und Medikamentenfavoriten brauchen den Server; in der
// öffentlichen Demo bleibt nur das Ein- und Ausblenden der Zusatzmodule.
const BEREICHE: Array<[Bereich, string]> = IST_DEMO
  ? [['module', 'Zusatzmodule']]
  : [
      ['module', 'Zusatzmodule'],
      ['audio', 'Audio'],
      ['transkription', 'Transkriptionsassistent'],
      ['favoriten', 'Medikamentenfavoriten'],
    ];

/**
 * Reiter „Einstellungen“ im Arztfenster, gegliedert in Bereiche: Zusatzmodule ein- und
 * ausblenden, Mikrofon und Lautsprecher wählen, den Transkriptionsassistenten einrichten. Was
 * dieses Gerät betrifft, merkt sich der Browser; die Sitzung und der Patientenbildschirm bleiben
 * unberührt. Sprachmodell, Ausgabeformate und Normalbefunde des Transkriptionsassistenten liegen
 * auf dem Server und gelten für die ganze Praxis.
 */
export function Einstellungen({ sitzung, transkript }: { sitzung: Sitzung; transkript: Transkript }) {
  const [bereich, setBereich] = useState<Bereich>('module');
  return (
    <>
      <header className="arbeit__kopf">
        <h1>Einstellungen</h1>
        <p>
          Gilt für diesen Rechner, soweit nichts anderes dabeisteht. Der Browser merkt sich die Wahl,
          auch nach einem Neustart.
        </p>
      </header>

      {BEREICHE.length > 1 && (
        <div className="einstellungen-reiter" role="tablist" aria-label="Bereiche der Einstellungen">
          {BEREICHE.map(([id, titel]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`einstellungen-reiter-${id}`}
              aria-selected={bereich === id}
              aria-controls={`einstellungen-feld-${id}`}
              onClick={() => setBereich(id)}
            >
              {titel}
            </button>
          ))}
        </div>
      )}

      <div
        role={BEREICHE.length > 1 ? 'tabpanel' : undefined}
        id={`einstellungen-feld-${bereich}`}
        aria-labelledby={BEREICHE.length > 1 ? `einstellungen-reiter-${bereich}` : undefined}
      >
        {bereich === 'module' && <Zusatzmodule transkript={transkript} />}
        {bereich === 'audio' && <Audio />}
        {bereich === 'transkription' && <Transkriptionsassistent sitzung={sitzung} transkript={transkript} />}
        {bereich === 'favoriten' && <FavoritenEditor sitzung={sitzung} />}
      </div>
    </>
  );
}

function Zusatzmodule({ transkript }: { transkript: Transkript }) {
  return (
    <section className="einstellungen" aria-labelledby="einstellungen-zusatz">
      <h2 id="einstellungen-zusatz">Zusatzmodule</h2>
      <p className="einstellungen__erklaerung">
        Ausgeschaltete Module verschwinden aus der Leiste links, aus der Übersicht und aus der
        Suche. Einschalten holt sie mit allen Einstellungen zurück.
      </p>
      <ul className="einstellungen__liste">
        {[...zuschaltbareModule, ...zusatzfunktionen].map((m) => (
          <ModulSchalter
            key={m.id}
            modul={m}
            fehlt={
              m.id === TRANSKRIPTION.id && !transkript.verfuegbar
                ? 'Dieser Server bietet ihn gerade nicht an (keine Verbindung, oder in einstellungen.json abgeschaltet).'
                : undefined
            }
          />
        ))}
      </ul>
    </section>
  );
}

/** Eingangsmikrofon dieses Rechners, dazu die Lautsprecher, die eingeschaltete Module anbieten. */
function Audio() {
  const zuschaltung = useZuschaltung();
  const ausgaben = useMemo(
    () => alleModule.filter((m) => m.einstellungen?.audio && istModulAn(m.id)),
    [zuschaltung], // eslint-disable-line react-hooks/exhaustive-deps
  );
  return (
    <>
      <Mikrofonwahl />
      {ausgaben.length > 0 ? (
        ausgaben.map((m) => {
          const Teil = m.einstellungen!.audio!;
          return <Teil key={m.id} />;
        })
      ) : (
        <section className="einstellungen" aria-labelledby="einstellungen-ausgabe">
          <h2 id="einstellungen-ausgabe">Sprachausgabe</h2>
          <p className="einstellungen__erklaerung">
            Ton gibt bisher nur der Roboter aus. Solange er unter Zusatzmodule ausgeschaltet ist, gibt
            es hier nichts zu wählen.
          </p>
        </section>
      )}
    </>
  );
}

function Transkriptionsassistent({ sitzung, transkript }: { sitzung: Sitzung; transkript: Transkript }) {
  const an = useModulAn(TRANSKRIPTION.id);
  if (!an || !transkript.verfuegbar) {
    return (
      <section className="einstellungen" aria-labelledby="einstellungen-transkription">
        <h2 id="einstellungen-transkription">Transkriptionsassistent</h2>
        <p className="einstellungen__erklaerung">
          {!an
            ? 'Der Transkriptionsassistent ist an diesem Rechner ausgeschaltet. Unter Zusatzmodule lässt er sich einschalten; dann stehen hier Sprachmodell, Ausgabeformate und Normalbefunde.'
            : 'Dieser Server bietet den Transkriptionsassistenten gerade nicht an (keine Verbindung, oder in einstellungen.json abgeschaltet).'}
        </p>
      </section>
    );
  }
  return (
    <>
      <Modellwahl sitzung={sitzung} transkript={transkript} />
      <Formate sitzung={sitzung} transkript={transkript} />
      <NormbefundEditor sitzung={sitzung} transkript={transkript} />
    </>
  );
}

function ModulSchalter({ modul, fehlt }: { modul: Zusatzfunktion; fehlt?: string }) {
  const id = useId();
  const an = useModulAn(modul.id);
  return (
    <li className="einstellungen__eintrag">
      <modul.symbol size={24} strokeWidth={1.5} aria-hidden="true" />
      <div className="einstellungen__text">
        <label htmlFor={id}>{modul.titel}</label>
        <p id={`${id}-hinweis`}>
          {modul.beschreibung}
          {modul.zuschaltbar?.hinweis && (
            <span className="einstellungen__zusatz"> {modul.zuschaltbar.hinweis}</span>
          )}
          {fehlt && <span className="einstellungen__zusatz"> {fehlt}</span>}
        </p>
      </div>
      <input
        type="checkbox"
        role="switch"
        id={id}
        className="einstellungen__schalter"
        checked={an}
        aria-describedby={`${id}-hinweis`}
        onChange={(e) => setzeModulAn(modul.id, e.target.checked)}
      />
    </li>
  );
}
