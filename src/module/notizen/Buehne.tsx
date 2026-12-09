import './buehne.css';
import { Fragment, useLayoutEffect, useRef, type RefObject } from 'react';
import { Ban, Check, Moon, Plus, RefreshCw, Sun, Sunrise, Sunset } from 'lucide-react';
import type { BuehneProps } from '../../kern/typen';
import type { NotizenZustand } from './index';
import {
  ARTEN,
  ZEITEN,
  bereiteAuf,
  gueltigeZeilen,
  hatSchema,
  hervorhebungen,
  istNull,
  zeigeMenge,
  type Art,
  type Block,
  type Dosis,
  type FreitextZustand,
  type MedZeile,
  type MedikationZustand,
} from './daten';

export function Buehne({ zustand }: BuehneProps<NotizenZustand>) {
  if (zustand.ansicht === 'freitext') return <FreitextBuehne freitext={zustand.freitext} />;
  if (zustand.ansicht === 'medikation') return <MedikationBuehne medikation={zustand.medikation} />;
  return (
    <div className="notizbuehne">
      <p className="notizbuehne__warte">Einen Moment, ich schreibe Ihnen etwas auf.</p>
    </div>
  );
}

/**
 * Passt die Schriftgröße (CSS-Variable --g) so an, dass der Inhalt in seinen Kasten passt:
 * von groß nach klein, bis nichts mehr übersteht. Läuft auch, wenn der Übersetzer Texte tauscht.
 */
function useEinpassen(ref: RefObject<HTMLElement | null>, schluessel: string, gross: number, klein: number) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const passe = () => {
      let g = gross;
      el.style.setProperty('--g', `${g}px`);
      while (g > klein && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) {
        g = Math.max(klein, Math.floor(g * 0.93));
        el.style.setProperty('--g', `${g}px`);
      }
    };
    passe();
    const beobachter = new MutationObserver(passe);
    beobachter.observe(el, { subtree: true, characterData: true, childList: true });
    void document.fonts?.ready.then(passe);
    return () => beobachter.disconnect();
  }, [ref, schluessel, gross, klein]);
}

function Hervorgehoben({ text }: { text: string }) {
  return (
    <>
      {hervorhebungen(text).map((t, i) =>
        t.hervor ? <mark key={i}>{t.text}</mark> : <Fragment key={i}>{t.text}</Fragment>,
      )}
    </>
  );
}

// ---------- Freitext ----------

function FreitextBuehne({ freitext }: { freitext: FreitextZustand }) {
  const kasten = useRef<HTMLDivElement>(null);
  const auf = bereiteAuf(freitext);
  const titel = freitext.titel.trim();
  useEinpassen(kasten, JSON.stringify(freitext), auf.schlagwort ? 150 : 64, 22);

  if (!titel && auf.bloecke.length === 0) {
    return (
      <div className="notizbuehne">
        <p className="notizbuehne__warte">Einen Moment, ich schreibe Ihnen etwas auf.</p>
      </div>
    );
  }

  if (auf.schlagwort) {
    const wort = titel || (auf.bloecke[0] as { text: string }).text;
    const unter = titel && auf.bloecke[0]?.art === 'absatz' ? auf.bloecke[0].text : null;
    return (
      <div className="notizbuehne">
        <div className="schlagwort" ref={kasten} data-nicht-uebersetzen lang="de" dir="ltr">
          <span className="schlagwort__strich" aria-hidden="true" />
          <h2>
            <Hervorgehoben text={wort} />
          </h2>
          {unter && (
            <p>
              <Hervorgehoben text={unter} />
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="notizbuehne">
      <article className="freitext" data-titel={titel ? 'ja' : undefined}>
        {titel && (
          <header className="freitext__kopf" data-nicht-uebersetzen lang="de" dir="ltr">
            <h2>
              <Hervorgehoben text={titel} />
            </h2>
          </header>
        )}
        <div className="freitext__text" ref={kasten} data-nicht-uebersetzen lang="de" dir="ltr">
          <div className="freitext__fluss" data-lang={auf.zeichen > 900 ? 'ja' : undefined}>
            {auf.bloecke.map((b, i) => (
              <BlockAnzeige key={i} block={b} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

function BlockAnzeige({ block }: { block: Block }) {
  if (block.art === 'ueberschrift')
    return (
      <h3>
        <Hervorgehoben text={block.text} />
      </h3>
    );
  if (block.art === 'absatz')
    return (
      <p>
        <Hervorgehoben text={block.text} />
      </p>
    );
  const Liste = block.nummeriert ? 'ol' : 'ul';
  return (
    <Liste>
      {block.punkte.map((p, i) => (
        <li key={i}>
          <Hervorgehoben text={p} />
        </li>
      ))}
    </Liste>
  );
}

// ---------- Medikation ----------

const ARTSYMBOL: Record<Art, typeof Plus> = { neu: Plus, geaendert: RefreshCw, abgesetzt: Ban, bleibt: Check };
const ZEITSYMBOL = [Sunrise, Sun, Sunset, Moon];

function MedikationBuehne({ medikation }: { medikation: MedikationZustand }) {
  const kasten = useRef<HTMLDivElement>(null);
  const zeilen = gueltigeZeilen(medikation);
  useEinpassen(kasten, JSON.stringify(zeilen), 38, 15);

  if (zeilen.length === 0) {
    return (
      <div className="notizbuehne">
        <p className="notizbuehne__warte">Gleich sehen Sie hier, was sich an Ihren Medikamenten ändert.</p>
      </div>
    );
  }

  const nurAbgesetzt = zeilen.every((z) => z.art === 'abgesetzt');

  return (
    <div className="notizbuehne">
      <article className="medplan">
        <header className="medplan__kopf">
          <h2>Ihre Medikamente</h2>
          <p>Was sich ab heute ändert</p>
        </header>

        <div className="medplan__kasten" ref={kasten}>
          <table className="medplan__tabelle">
            {!nurAbgesetzt && (
              <thead>
                <tr>
                  <th scope="col" className="medplan__spalte-name">
                    Medikament
                  </th>
                  {ZEITEN.map((zeit, i) => {
                    const Symbol = ZEITSYMBOL[i];
                    return (
                      <th key={zeit} scope="col" className="medplan__spalte-zeit">
                        <Symbol aria-hidden="true" />
                        <span>{zeit}</span>
                      </th>
                    );
                  })}
                  <th scope="col" className="medplan__spalte-grund">
                    Wofür
                  </th>
                </tr>
              </thead>
            )}
            {ARTEN.map((a) => {
              const gruppe = zeilen.filter((z) => z.art === a.id);
              if (gruppe.length === 0) return null;
              const Symbol = ARTSYMBOL[a.id];
              return (
                <tbody key={a.id} data-art={a.id}>
                  <tr className="medplan__gruppe">
                    <th colSpan={6} scope="rowgroup">
                      <span className="medplan__marke">
                        <Symbol aria-hidden="true" />
                        {a.buehne}
                      </span>
                    </th>
                  </tr>
                  {gruppe.map((z) => (
                    <MedZeileAnzeige key={z.id} zeile={z} />
                  ))}
                </tbody>
              );
            })}
          </table>
        </div>
      </article>
    </div>
  );
}

function MedZeileAnzeige({ zeile }: { zeile: MedZeile }) {
  const abgesetzt = zeile.art === 'abgesetzt';
  const geaendert = zeile.art === 'geaendert';
  const freiDazu = hatSchema(zeile.dosis) ? zeile.dosis.frei.trim() : '';
  const hinweise = [freiDazu, zeile.hinweis.trim()].filter(Boolean);

  return (
    <tr className="medplan__zeile">
      <td className="medplan__name">
        <strong data-nicht-uebersetzen lang="de" dir="ltr">
          {zeile.name}
          {zeile.staerke.trim() && <span> {zeile.staerke.trim()}</span>}
        </strong>
        {zeile.einheit.trim() && !abgesetzt && (
          <small className="medplan__einheit">{zeile.einheit.trim()}</small>
        )}
        {hinweise.length > 0 && (
          <small className="medplan__hinweis" data-nicht-uebersetzen lang="de" dir="ltr">
            {hinweise.join(' · ')}
          </small>
        )}
      </td>
      {abgesetzt ? (
        <td colSpan={4} className="medplan__stopp">
          <Ban aria-hidden="true" />
          <span>Nicht mehr nehmen</span>
        </td>
      ) : hatSchema(zeile.dosis) || (geaendert && hatSchema(zeile.vorher)) ? (
        ZEITEN.map((zeit, i) => (
          <MengenZelle
            key={zeit}
            jetzt={zeile.dosis}
            vorher={geaendert ? zeile.vorher : null}
            i={i}
          />
        ))
      ) : (
        <td colSpan={4} className="medplan__frei">
          {geaendert && zeile.vorher.frei.trim() && (
            <s data-nicht-uebersetzen lang="de" dir="ltr">
              {zeile.vorher.frei.trim()}
            </s>
          )}
          <span data-nicht-uebersetzen lang="de" dir="ltr">
            {zeile.dosis.frei.trim()}
          </span>
        </td>
      )}
      <td className="medplan__grund">
        {abgesetzt && zeile.grund.trim() && <small>Grund:</small>}
        <span data-nicht-uebersetzen lang="de" dir="ltr">
          {zeile.grund.trim()}
        </span>
      </td>
    </tr>
  );
}

function MengenZelle({ jetzt, vorher, i }: { jetzt: Dosis; vorher: Dosis | null; i: number }) {
  const neu = jetzt.schema[i];
  const alt = vorher ? vorher.schema[i] : null;
  const anders = alt !== null && zeigeMenge(alt || '0') !== zeigeMenge(neu || '0');
  return (
    <td className="medplan__menge" data-null={istNull(neu) || undefined} data-anders={anders || undefined}>
      {anders && <s className="medplan__alt">{istNull(alt) ? '0' : zeigeMenge(alt)}</s>}
      <span>{istNull(neu) ? (anders ? '0' : '–') : zeigeMenge(neu)}</span>
    </td>
  );
}
