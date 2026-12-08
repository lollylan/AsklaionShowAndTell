import { useId } from 'react';
import { zuschaltbareModule } from '../kern/register';
import { setzeModulAn, useModulAn } from '../kern/zuschaltung';
import type { BeliebigesModul } from '../kern/typen';

/**
 * Reiter „Einstellungen“ im Arztfenster: Zusatzmodule an diesem Rechner ein- und ausblenden.
 * Was hier steht, merkt sich der Browser dieses Geräts; die Sitzung und der
 * Patientenbildschirm bleiben unberührt.
 */
export function Einstellungen() {
  return (
    <>
      <header className="arbeit__kopf">
        <h1>Einstellungen</h1>
        <p>
          Gilt nur für diesen Rechner. Der Browser merkt sich die Wahl, auch nach einem Neustart.
        </p>
      </header>

      <section className="einstellungen" aria-labelledby="einstellungen-zusatz">
        <h2 id="einstellungen-zusatz">Zusatzmodule</h2>
        <p className="einstellungen__erklaerung">
          Ausgeschaltete Module verschwinden aus der Leiste links, aus der Übersicht und aus der
          Suche. Einschalten holt sie mit allen Einstellungen zurück.
        </p>
        <ul className="einstellungen__liste">
          {zuschaltbareModule.map((m) => (
            <ModulSchalter key={m.id} modul={m} />
          ))}
        </ul>
      </section>
    </>
  );
}

function ModulSchalter({ modul }: { modul: BeliebigesModul }) {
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
