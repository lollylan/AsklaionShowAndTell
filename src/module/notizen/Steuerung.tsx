import './steuerung.css';
import { useEffect, useId, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Ban,
  Check,
  ChevronDown,
  Star,
  MonitorPlay,
  NotebookPen,
  Pill,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import type { SteuerungProps } from '../../kern/typen';
import type { NotizenZustand } from './index';
import { MEDIKAMENTE } from '../medikamente/daten';
import {
  ARTEN,
  EINHEITEN,
  ZEITEN,
  dosisText,
  gueltigeZeilen,
  hatSchema,
  medikationKurz,
  neueZeile,
  type Art,
  type Dosis,
  type FreitextZustand,
  type MedZeile,
  type MedikationZustand,
} from './daten';
import { useFavoriten, zeileAusFavorit, type Favorit } from './favoriten';

const SYMBOL: Record<Art, typeof Plus> = { neu: Plus, geaendert: RefreshCw, abgesetzt: Ban, bleibt: Check };

/** Namen für die Vorschlagsliste: Wirkstoffe und Handelsnamen aus dem Modul Medikamente. */
const NAMEN = [...new Set(MEDIKAMENTE.flatMap((m) => [m.name, ...m.handelsnamen]))].sort((a, b) =>
  a.localeCompare(b, 'de'),
);

export function Steuerung({ zustand, aendern }: SteuerungProps<NotizenZustand>) {
  const { ansicht } = zustand;
  return (
    <div className="notiz">
      <div className="notiz__wahl" role="group" aria-label="Was der Patient sehen soll">
        <button
          type="button"
          className="notiz__karte"
          aria-pressed={ansicht === 'freitext'}
          onClick={() => aendern({ ansicht: ansicht === 'freitext' ? null : 'freitext' })}
        >
          <NotebookPen size={22} strokeWidth={1.75} aria-hidden="true" />
          <span>
            <strong>Freitext</strong>
            <small>Stichwort, Diagnose oder Text aus dem Arztbrief</small>
          </span>
        </button>
        <button
          type="button"
          className="notiz__karte"
          aria-pressed={ansicht === 'medikation'}
          onClick={() => aendern({ ansicht: ansicht === 'medikation' ? null : 'medikation' })}
        >
          <Pill size={22} strokeWidth={1.75} aria-hidden="true" />
          <span>
            <strong>Medikationsänderung</strong>
            <small>Neu ansetzen, ändern, absetzen – wie im Medikationsplan</small>
          </span>
        </button>
      </div>

      {ansicht && (
        <p className="notiz__laeuft" role="status">
          <MonitorPlay size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>
            {ansicht === 'freitext' ? (
              <>
                Der Patient sieht den <strong>Freitext</strong> – jede Änderung erscheint sofort.
              </>
            ) : (
              <>
                Der Patient sieht die <strong>Medikationsänderung</strong>
                {medikationKurz(zustand.medikation) ? ` (${medikationKurz(zustand.medikation)}).` : '.'}
              </>
            )}{' '}
            Zum Vorbereiten die Bühne verdecken (Taste B).
          </span>
          <button type="button" className="knopf" onClick={() => aendern({ ansicht: null })}>
            Schließen
          </button>
        </p>
      )}

      {ansicht === 'freitext' && (
        <FreitextEingabe
          freitext={zustand.freitext}
          aendern={(f) => aendern((alt) => ({ ...alt, freitext: { ...alt.freitext, ...f } }))}
        />
      )}
      {ansicht === 'medikation' && (
        <MedikationEingabe
          medikation={zustand.medikation}
          aendern={(neu) => aendern((alt) => ({ ...alt, medikation: neu(alt.medikation) }))}
        />
      )}

      <footer className="notiz__fuss">
        <p>
          <strong>Datenschutz.</strong> Bitte keine Namen, Geburtsdaten oder Adressen eintragen: Der
          Text geht an den Patientenbildschirm und auf den Handzettel. Gespeichert wird er nicht;
          „Neue Sitzung“ löscht ihn. Eingetippter Text wird nicht übersetzt, nur die Beschriftungen
          drumherum.
        </p>
      </footer>
    </div>
  );
}

/** Tablet-Modus: vor dem Zeigen den Text bzw. die Medikamente eintippen. */
export function Vorgabe({ id, zustand, aendern }: SteuerungProps<NotizenZustand> & { id: string }) {
  return (
    <div className="notiz">
      {id === 'medikation' ? (
        <MedikationEingabe
          medikation={zustand.medikation}
          aendern={(neu) => aendern((alt) => ({ ...alt, medikation: neu(alt.medikation) }))}
        />
      ) : (
        <FreitextEingabe
          freitext={zustand.freitext}
          aendern={(f) => aendern((alt) => ({ ...alt, freitext: { ...alt.freitext, ...f } }))}
        />
      )}
    </div>
  );
}

// ---------- Freitext ----------

function FreitextEingabe({
  freitext,
  aendern,
}: {
  freitext: FreitextZustand;
  aendern: (f: Partial<FreitextZustand>) => void;
}) {
  const nr = useId();
  return (
    <section className="notiz__frei" aria-label="Freitext">
      <div className="notiz__feld">
        <label htmlFor={`${nr}-titel`}>Überschrift (freiwillig)</label>
        <input
          id={`${nr}-titel`}
          type="text"
          value={freitext.titel}
          placeholder="z. B. Ihre Diagnosen"
          onChange={(e) => aendern({ titel: e.target.value })}
        />
      </div>
      <div className="notiz__feld">
        <label htmlFor={`${nr}-text`}>Text</label>
        <textarea
          id={`${nr}-text`}
          rows={9}
          value={freitext.text}
          placeholder={'Ein Stichwort wie „Gürtelrose“ – oder einen Absatz aus dem Arztbrief einfügen.'}
          onChange={(e) => aendern({ text: e.target.value })}
        />
      </div>
      <div className="notiz__zeile">
        <label className="notiz__haken">
          <input
            type="checkbox"
            checked={freitext.ohneKodes}
            onChange={(e) => aendern({ ohneKodes: e.target.checked })}
          />
          ICD-Kodes ausblenden, z. B. „(I10.90 G)“
        </label>
        <button
          type="button"
          className="knopf"
          disabled={!freitext.text && !freitext.titel}
          onClick={() => aendern({ titel: '', text: '' })}
        >
          <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
          Leeren
        </button>
      </div>
      <ul className="notiz__tipps">
        <li>Ein einzelnes Wort oder eine kurze Zeile erscheint groß in der Mitte.</li>
        <li>
          Zeilen mit „-“ oder „1.“ am Anfang werden zur Liste, eine kurze Zeile mit Doppelpunkt am
          Ende zur Zwischenüberschrift. Aus dem PDF umbrochene Sätze werden wieder zusammengefügt.
        </li>
        <li>
          Mit Sternchen hervorheben: <code>*wichtig*</code>.
        </li>
      </ul>
    </section>
  );
}

// ---------- Medikation ----------

function MedikationEingabe({
  medikation,
  aendern,
}: {
  medikation: MedikationZustand;
  aendern: (neu: (alt: MedikationZustand) => MedikationZustand) => void;
}) {
  const liste = useId();
  const einheiten = useId();
  const zeilen = medikation.zeilen;

  const setzeZeile = (id: string, teil: Partial<MedZeile>) =>
    aendern((alt) => ({ zeilen: alt.zeilen.map((z) => (z.id === id ? { ...z, ...teil } : z)) }));
  const verschiebe = (id: string, um: -1 | 1) =>
    aendern((alt) => {
      const i = alt.zeilen.findIndex((z) => z.id === id);
      const j = i + um;
      if (i < 0 || j < 0 || j >= alt.zeilen.length) return alt;
      const neu = [...alt.zeilen];
      [neu[i], neu[j]] = [neu[j], neu[i]];
      return { zeilen: neu };
    });
  const entferne = (id: string) => aendern((alt) => ({ zeilen: alt.zeilen.filter((z) => z.id !== id) }));
  const fuegeHinzu = (art: Art) => aendern((alt) => ({ zeilen: [...alt.zeilen, neueZeile(art)] }));

  return (
    <section className="notiz__med" aria-label="Medikationsänderung">
      <Favoriten zeilen={zeilen} aendern={aendern} />

      <datalist id={liste}>
        {NAMEN.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
      <datalist id={einheiten}>
        {EINHEITEN.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>

      {zeilen.length === 0 && (
        <p className="notiz__leer">
          Noch keine Medikamente. Unten wählen, was passieren soll – je Medikament eine Zeile.
        </p>
      )}

      <ol className="notiz__zeilen">
        {zeilen.map((z, i) => (
          <li key={z.id} className="notiz__med-zeile" data-art={z.art}>
            <ZeileEingabe
              zeile={z}
              liste={liste}
              einheiten={einheiten}
              setze={(teil) => setzeZeile(z.id, teil)}
              hoch={i > 0 ? () => verschiebe(z.id, -1) : undefined}
              runter={i < zeilen.length - 1 ? () => verschiebe(z.id, 1) : undefined}
              entferne={() => entferne(z.id)}
            />
          </li>
        ))}
      </ol>

      <div className="notiz__dazu" role="group" aria-label="Medikament hinzufügen">
        {ARTEN.map((a) => {
          const Symbol = SYMBOL[a.id];
          return (
            <button
              key={a.id}
              type="button"
              className="notiz__dazu-knopf"
              data-art={a.id}
              onClick={() => fuegeHinzu(a.id)}
            >
              <Symbol size={17} strokeWidth={2} aria-hidden="true" />
              {a.knopf}
            </button>
          );
        })}
        <button
          type="button"
          className="knopf notiz__alle-weg"
          disabled={zeilen.length === 0}
          onClick={() => aendern(() => ({ zeilen: [] }))}
        >
          <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
          Alle entfernen
        </button>
      </div>

      {gueltigeZeilen(medikation).length < zeilen.length && (
        <p className="notiz__hinweis">Zeilen ohne Medikamentennamen erscheinen nicht beim Patienten.</p>
      )}
    </section>
  );
}

/**
 * Medikamentenfavoriten oben im Plan: je Gruppe ein Knopf, der ein schwebendes Auswahlfeld
 * öffnet (drei Favoriten je Zeile). Es schiebt nichts zur Seite und bleibt offen, solange man
 * Haken setzt; ein Haken setzt das Medikament mit fertiger Dosierung als „Neu ansetzen“ in den
 * Plan, das Abhaken nimmt die Zeile wieder heraus. Gepflegt unter Einstellungen →
 * Medikamentenfavoriten.
 */
function Favoriten({
  zeilen,
  aendern,
}: {
  zeilen: MedZeile[];
  aendern: (neu: (alt: MedikationZustand) => MedikationZustand) => void;
}) {
  const { gruppen } = useFavoriten();
  const [offen, setOffen] = useState<string | null>(null);
  const rahmen = useRef<HTMLDivElement>(null);
  const feld = useId();

  // Klick daneben oder Escape schließt das Auswahlfeld.
  useEffect(() => {
    if (!offen) return;
    const daneben = (e: PointerEvent) => {
      if (!rahmen.current?.contains(e.target as Node)) setOffen(null);
    };
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOffen(null);
    };
    document.addEventListener('pointerdown', daneben);
    document.addEventListener('keydown', taste);
    return () => {
      document.removeEventListener('pointerdown', daneben);
      document.removeEventListener('keydown', taste);
    };
  }, [offen]);

  if (gruppen.length === 0) return null;
  const gewaehlt = new Set(zeilen.map((z) => z.favorit).filter(Boolean));
  const schalte = (f: Favorit, an: boolean) =>
    aendern((alt) =>
      an
        ? alt.zeilen.some((z) => z.favorit === f.id)
          ? alt
          : { zeilen: [...alt.zeilen, zeileAusFavorit(f)] }
        : { zeilen: alt.zeilen.filter((z) => z.favorit !== f.id) },
    );
  const gruppe = gruppen.find((g) => g.id === offen) ?? null;

  return (
    <div className="notiz__favoriten" ref={rahmen}>
      <div className="notiz__fav-leiste" role="group" aria-label="Favoriten">
        <span className="notiz__fav-titel">
          <Star size={16} strokeWidth={2} aria-hidden="true" />
          Favoriten
        </span>
        {gruppen.map((g) => {
          const anzahl = g.medikamente.filter((m) => gewaehlt.has(m.id)).length;
          return (
            <button
              key={g.id}
              type="button"
              className="notiz__fav-knopf"
              aria-expanded={offen === g.id}
              aria-controls={offen === g.id ? feld : undefined}
              onClick={() => setOffen((alt) => (alt === g.id ? null : g.id))}
            >
              {g.titel}
              {anzahl > 0 && <span className="notiz__fav-zahl">{anzahl}</span>}
              <ChevronDown size={16} strokeWidth={2} aria-hidden="true" className="notiz__fav-pfeil" />
            </button>
          );
        })}
      </div>

      {gruppe && (
        <div className="notiz__fav-feld" id={feld} role="group" aria-label={gruppe.titel}>
          {gruppe.medikamente.length === 0 ? (
            <p className="notiz__hinweis">Noch keine Medikamente in dieser Gruppe.</p>
          ) : (
            <ul>
              {gruppe.medikamente.map((m) => (
                <li key={m.id}>
                  <label className="notiz__fav">
                    <input
                      type="checkbox"
                      checked={gewaehlt.has(m.id)}
                      onChange={(e) => schalte(m, e.target.checked)}
                    />
                    <span>
                      <strong>
                        {m.name}
                        {m.staerke && ` ${m.staerke}`}
                      </strong>
                      <span className="notiz__fav-dosis">
                        {dosisText(m.dosis) + (hatSchema(m.dosis) && m.einheit ? ` ${m.einheit}` : '')}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          <div className="notiz__fav-fuss">
            <span>Abgehakte Medikamente stehen unten als „Neu“ und lassen sich dort anpassen.</span>
            <button type="button" className="knopf" onClick={() => setOffen(null)}>
              Fertig
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ZeileEingabe({
  zeile,
  liste,
  einheiten,
  setze,
  hoch,
  runter,
  entferne,
}: {
  zeile: MedZeile;
  liste: string;
  einheiten: string;
  setze: (teil: Partial<MedZeile>) => void;
  hoch?: () => void;
  runter?: () => void;
  entferne: () => void;
}) {
  const nr = useId();
  const abgesetzt = zeile.art === 'abgesetzt';

  return (
    <>
      <div className="notiz__kopfzeile">
        <div className="notiz__arten" role="radiogroup" aria-label="Was passiert">
          {ARTEN.map((a) => {
            const Symbol = SYMBOL[a.id];
            return (
              <button
                key={a.id}
                type="button"
                role="radio"
                aria-checked={zeile.art === a.id}
                data-art={a.id}
                onClick={() =>
                  setze(
                    a.id === 'geaendert' && zeile.art !== 'geaendert' && !dosisText(zeile.vorher)
                      ? { art: a.id, vorher: zeile.dosis }
                      : { art: a.id },
                  )
                }
              >
                <Symbol size={15} strokeWidth={2} aria-hidden="true" />
                {a.name}
              </button>
            );
          })}
        </div>
        <div className="notiz__ordnen">
          <button type="button" disabled={!hoch} onClick={hoch} aria-label="Nach oben">
            <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button type="button" disabled={!runter} onClick={runter} aria-label="Nach unten">
            <ArrowDown size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button type="button" onClick={entferne} aria-label="Zeile entfernen">
            <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="notiz__felder">
        <div className="notiz__feld notiz__feld--name">
          <label htmlFor={`${nr}-name`}>Medikament</label>
          <input
            id={`${nr}-name`}
            type="text"
            list={liste}
            value={zeile.name}
            placeholder="Wirkstoff oder Handelsname"
            onChange={(e) => setze({ name: e.target.value })}
          />
        </div>
        <div className="notiz__feld notiz__feld--klein">
          <label htmlFor={`${nr}-staerke`}>Stärke</label>
          <input
            id={`${nr}-staerke`}
            type="text"
            value={zeile.staerke}
            placeholder="5 mg"
            onChange={(e) => setze({ staerke: e.target.value })}
          />
        </div>
        {!abgesetzt && (
          <div className="notiz__feld notiz__feld--klein">
            <label htmlFor={`${nr}-einheit`}>Einheit</label>
            <input
              id={`${nr}-einheit`}
              type="text"
              list={einheiten}
              value={zeile.einheit}
              placeholder="Tablette"
              onChange={(e) => setze({ einheit: e.target.value })}
            />
          </div>
        )}
      </div>

      {zeile.art === 'geaendert' && (
        <DosisEingabe
          titel="Bisher"
          dosis={zeile.vorher}
          setze={(vorher) => setze({ vorher })}
        />
      )}
      {!abgesetzt && (
        <DosisEingabe
          titel={zeile.art === 'geaendert' ? 'Ab jetzt' : 'Einnahme'}
          dosis={zeile.dosis}
          setze={(dosis) => setze({ dosis })}
        />
      )}

      <div className="notiz__felder">
        <div className="notiz__feld">
          <label htmlFor={`${nr}-grund`}>{abgesetzt ? 'Warum abgesetzt' : 'Wofür'}</label>
          <input
            id={`${nr}-grund`}
            type="text"
            value={zeile.grund}
            placeholder={abgesetzt ? 'z. B. nicht mehr nötig, Nebenwirkung' : 'z. B. Blutdruck'}
            onChange={(e) => setze({ grund: e.target.value })}
          />
        </div>
        <div className="notiz__feld">
          <label htmlFor={`${nr}-hinweis`}>Hinweis</label>
          <input
            id={`${nr}-hinweis`}
            type="text"
            value={zeile.hinweis}
            placeholder={abgesetzt ? 'z. B. langsam ausschleichen' : 'z. B. vor dem Frühstück'}
            onChange={(e) => setze({ hinweis: e.target.value })}
          />
        </div>
      </div>
    </>
  );
}

function DosisEingabe({
  titel,
  dosis,
  setze,
}: {
  titel: string;
  dosis: Dosis;
  setze: (d: Dosis) => void;
}) {
  const nr = useId();
  return (
    <fieldset className="notiz__dosis">
      <legend>{titel}</legend>
      {ZEITEN.map((zeit, i) => (
        <div key={zeit} className="notiz__feld notiz__feld--zeit">
          <label htmlFor={`${nr}-${i}`}>{zeit}</label>
          <input
            id={`${nr}-${i}`}
            type="text"
            inputMode="decimal"
            value={dosis.schema[i]}
            placeholder="0"
            onChange={(e) => {
              const schema = [...dosis.schema] as Dosis['schema'];
              schema[i] = e.target.value;
              setze({ ...dosis, schema });
            }}
          />
        </div>
      ))}
      <span className="notiz__oder">oder</span>
      <div className="notiz__feld notiz__feld--frei">
        <label htmlFor={`${nr}-frei`}>Andere Einnahme</label>
        <input
          id={`${nr}-frei`}
          type="text"
          value={dosis.frei}
          placeholder="z. B. bei Bedarf, höchstens 3 am Tag"
          onChange={(e) => setze({ ...dosis, frei: e.target.value })}
        />
      </div>
    </fieldset>
  );
}
