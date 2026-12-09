import './handzettel.css';
import { Fragment } from 'react';
import {
  ARTEN,
  ZEITEN,
  bereiteAuf,
  entpackeFreitext,
  entpackeMedikation,
  hatSchema,
  hervorhebungen,
  istNull,
  zeigeMenge,
  zerlegeId,
  type Block,
  type Dosis,
  type MedZeile,
} from './daten';

/** Druckfassung: der Freitext bzw. die Medikationsänderung, so wie sie gezeigt wurde. */
export function Handzettel({ id }: { id: string }) {
  const { kopf, paket } = zerlegeId(id);
  if (!paket) return null;
  return kopf === 'medikation' ? <Medikation paket={paket} /> : <Freitext paket={paket} />;
}

function Text({ text }: { text: string }) {
  return (
    <>
      {hervorhebungen(text).map((t, i) =>
        t.hervor ? <strong key={i}>{t.text}</strong> : <Fragment key={i}>{t.text}</Fragment>,
      )}
    </>
  );
}

function Freitext({ paket }: { paket: string }) {
  const freitext = entpackeFreitext(paket);
  if (!freitext) return null;
  const auf = bereiteAuf(freitext);
  const titel = freitext.titel.trim() || (auf.schlagwort ? (auf.bloecke[0] as { text: string })?.text : '');
  const bloecke = auf.schlagwort && !freitext.titel.trim() ? [] : auf.bloecke;

  return (
    <div className="zettel-notiz" data-nicht-uebersetzen lang="de" dir="ltr">
      {titel && (
        <h3>
          <Text text={titel} />
        </h3>
      )}
      {bloecke.map((b, i) => (
        <BlockDruck key={i} block={b} />
      ))}
    </div>
  );
}

function BlockDruck({ block }: { block: Block }) {
  if (block.art === 'ueberschrift')
    return (
      <h4>
        <Text text={block.text} />
      </h4>
    );
  if (block.art === 'absatz')
    return (
      <p>
        <Text text={block.text} />
      </p>
    );
  const Liste = block.nummeriert ? 'ol' : 'ul';
  return (
    <Liste>
      {block.punkte.map((p, i) => (
        <li key={i}>
          <Text text={p} />
        </li>
      ))}
    </Liste>
  );
}

function Menge({ d, i }: { d: Dosis; i: number }) {
  const s = d.schema[i];
  return <>{istNull(s) ? '0' : zeigeMenge(s)}</>;
}

function Medikation({ paket }: { paket: string }) {
  const medikation = entpackeMedikation(paket);
  if (!medikation) return null;

  return (
    <section className="zettel-med">
      <h3>Ihre Medikamente – was sich ändert</h3>
      <table>
        <thead>
          <tr>
            <th scope="col">Medikament</th>
            {ZEITEN.map((z) => (
              <th key={z} scope="col" className="zettel-med__zeit">
                {z}
              </th>
            ))}
            <th scope="col">Einheit</th>
            <th scope="col">Wofür / Hinweis</th>
          </tr>
        </thead>
        {ARTEN.map((a) => {
          const gruppe = medikation.zeilen.filter((z) => z.art === a.id);
          if (gruppe.length === 0) return null;
          return (
            <tbody key={a.id} data-art={a.id}>
              <tr className="zettel-med__gruppe">
                <th colSpan={7} scope="rowgroup">
                  {a.buehne}
                </th>
              </tr>
              {gruppe.map((z) => (
                <ZeileDruck key={z.id} zeile={z} />
              ))}
            </tbody>
          );
        })}
      </table>
      <p className="zettel__leise">
        Bitte bringen Sie Ihren Medikationsplan zum nächsten Termin mit, damit er angepasst wird.
      </p>
    </section>
  );
}

function ZeileDruck({ zeile }: { zeile: MedZeile }) {
  const abgesetzt = zeile.art === 'abgesetzt';
  const geaendert = zeile.art === 'geaendert';
  const schema = hatSchema(zeile.dosis) || (geaendert && hatSchema(zeile.vorher));
  const freiDazu = hatSchema(zeile.dosis) ? zeile.dosis.frei.trim() : '';

  return (
    <tr>
      <td className="zettel-med__name">
        <strong data-nicht-uebersetzen lang="de" dir="ltr">
          {zeile.name}
          {zeile.staerke.trim() && ` ${zeile.staerke.trim()}`}
        </strong>
      </td>
      {abgesetzt ? (
        <td colSpan={4} className="zettel-med__stopp">
          Nicht mehr nehmen
        </td>
      ) : schema ? (
        ZEITEN.map((zeit, i) => {
          const anders =
            geaendert && zeigeMenge(zeile.vorher.schema[i] || '0') !== zeigeMenge(zeile.dosis.schema[i] || '0');
          return (
            <td key={zeit} className="zettel-med__menge">
              {anders && (
                <s>
                  <Menge d={zeile.vorher} i={i} />
                </s>
              )}
              <Menge d={zeile.dosis} i={i} />
            </td>
          );
        })
      ) : (
        <td colSpan={4} className="zettel-med__frei" data-nicht-uebersetzen lang="de" dir="ltr">
          {geaendert && zeile.vorher.frei.trim() && <s>{zeile.vorher.frei.trim()}</s>}{' '}
          {zeile.dosis.frei.trim()}
        </td>
      )}
      <td>{abgesetzt ? '' : zeile.einheit.trim()}</td>
      <td>
        {abgesetzt && zeile.grund.trim() && <span>Grund: </span>}
        <span data-nicht-uebersetzen lang="de" dir="ltr">
          {[zeile.grund.trim(), freiDazu, zeile.hinweis.trim()].filter(Boolean).join(' · ')}
        </span>
      </td>
    </tr>
  );
}
