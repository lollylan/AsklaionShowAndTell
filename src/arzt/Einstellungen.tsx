import { useId } from 'react';
import { zusatzfunktionen, zuschaltbareModule, type Zusatzfunktion } from '../kern/register';
import { setzeModulAn, useModulAn } from '../kern/zuschaltung';
import { IST_DEMO } from '../kern/pfad';
import type { Sitzung } from '../kern/sitzung';
import { Formate } from '../transkription/Formate';
import { Modellwahl } from '../transkription/Modellwahl';
import { NormbefundEditor } from '../transkription/NormbefundEditor';
import { TRANSKRIPTION } from '../transkription/funktion';
import type { Transkript } from '../transkription/transkription';
import { Mikrofonwahl } from './Mikrofonwahl';

/**
 * Reiter „Einstellungen“ im Arztfenster: Zusatzmodule und Zusatzfunktionen an diesem Rechner
 * ein- und ausblenden, das Mikrofon wählen. Das merkt sich der Browser dieses Geräts; die
 * Sitzung und der Patientenbildschirm bleiben unberührt. Nur Sprachmodell, Ausgabeformate und
 * Normalbefunde des Transkriptionsassistenten liegen auf dem Server und gelten für die ganze Praxis.
 */
export function Einstellungen({ sitzung, transkript }: { sitzung: Sitzung; transkript: Transkript }) {
  const transkriptionAn = useModulAn(TRANSKRIPTION.id);
  return (
    <>
      <header className="arbeit__kopf">
        <h1>Einstellungen</h1>
        <p>
          Gilt für diesen Rechner, soweit nichts anderes dabeisteht. Der Browser merkt sich die Wahl,
          auch nach einem Neustart.
        </p>
      </header>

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

      {!IST_DEMO && <Mikrofonwahl />}
      {transkriptionAn && transkript.verfuegbar && <Modellwahl sitzung={sitzung} transkript={transkript} />}
      {transkriptionAn && transkript.verfuegbar && <Formate sitzung={sitzung} transkript={transkript} />}
      {transkriptionAn && transkript.verfuegbar && <NormbefundEditor sitzung={sitzung} transkript={transkript} />}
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
