import './gespraech.css';
import { useEffect, useRef } from 'react';
import { ArrowLeftRight, Mic, MicOff, Stethoscope, Trash2, TriangleAlert, User, X } from 'lucide-react';
import { findeSprache } from '../sprachen/sprachen';
import type { Gespraech, MikrofonLage, Zeile } from './dolmetscher';

/** Für so viele letzte Äußerungen hält der Server den Ton bereit (TON_BEHALTEN in server/sprache.mjs). */
const TAUSCHBAR = 6;

type Blick = 'arzt' | 'patient';

/**
 * Eine Äußerung aus Sicht des Betrachters: groß in seiner Sprache, klein darunter in der
 * anderen. Wer selbst gesprochen hat, sieht also groß, was gehört wurde – und kann
 * widersprechen, wenn es nicht stimmt.
 */
function Aeusserung({ zeile, blick }: { zeile: Zeile; blick: Blick }) {
  const eigene = zeile.sprecher === blick;
  const gross = eigene ? zeile.original : zeile.uebersetzung;
  const klein = eigene ? zeile.uebersetzung : zeile.original;
  const grossSprache = eigene ? zeile.von : zeile.nach;
  const kleinSprache = eigene ? zeile.nach : zeile.von;
  const wartet = zeile.stand === 'erkennt' || zeile.stand === 'uebersetzt';

  return (
    <li className="aeusserung" data-sprecher={zeile.sprecher ?? 'offen'} data-stand={zeile.stand}>
      <span className="aeusserung__wer" aria-hidden="true">
        {zeile.sprecher === 'arzt' ? (
          <Stethoscope strokeWidth={1.75} />
        ) : zeile.sprecher === 'patient' ? (
          <User strokeWidth={1.75} />
        ) : (
          <Mic strokeWidth={1.75} />
        )}
      </span>
      <div className="aeusserung__text">
        <p className="aeusserung__gross" lang={grossSprache ?? undefined} dir="auto">
          {gross ??
            (zeile.stand === 'fehler' ? (
              '–'
            ) : (
              <span className="aeusserung__punkte" aria-label="wird übersetzt">
                <i />
                <i />
                <i />
              </span>
            ))}
        </p>
        {(klein || (wartet && gross)) && (
          <p className="aeusserung__klein" lang={kleinSprache ?? undefined} dir="auto">
            {klein ?? '…'}
          </p>
        )}
      </div>
    </li>
  );
}

/** Patientenbildschirm: die letzten Äußerungen als Band am unteren Rand, über dem Bild. */
export function BuehnenGespraech({ gespraech }: { gespraech: Gespraech }) {
  // Zwei Äußerungen reichen: die neueste groß, die davor als Anschluss. Mehr verdeckt das Bild.
  const letzte = gespraech.zeilen.slice(-2);
  return (
    <div className="gespraech gespraech--buehne" aria-live="polite">
      <ul className="gespraech__liste">
        {letzte.map((zeile) => (
          <Aeusserung key={zeile.id} zeile={zeile} blick="patient" />
        ))}
      </ul>
      <span
        className="gespraech__ohr"
        data-lage={gespraech.spricht ? 'spricht' : gespraech.hoert ? 'hoert' : 'aus'}
        aria-hidden="true"
      >
        {gespraech.hoert ? <Mic strokeWidth={1.75} /> : <MicOff strokeWidth={1.75} />}
      </span>
    </div>
  );
}

interface LeisteProps {
  gespraech: Gespraech;
  mikrofon: MikrofonLage;
  /** Code der Patientensprache. */
  patient: string;
  beiTausch: (id: number) => void;
  beiLeeren: () => void;
  beiAus: () => void;
}

/** Arztfenster: das Gespräch als Leiste über dem unteren Rand der Arbeitsfläche. */
export function GespraechsLeiste({ gespraech, mikrofon, patient, beiTausch, beiLeeren, beiAus }: LeisteProps) {
  const liste = useRef<HTMLUListElement>(null);
  const sprache = findeSprache(patient);
  const { zeilen } = gespraech;

  // Immer das Neueste zeigen.
  const letzte = zeilen[zeilen.length - 1];
  useEffect(() => {
    liste.current?.scrollTo({ top: liste.current.scrollHeight });
  }, [zeilen.length, letzte?.original, letzte?.uebersetzung]);

  const stoerung =
    patient === 'de'
      ? 'Bitte rechts die Sprache des Patienten wählen – dann beginnt die Übersetzung.'
      : mikrofon.art === 'fehler'
        ? mikrofon.text
        : mikrofon.art === 'besetzt'
          ? 'In diesem Raum nimmt schon ein anderes Steuerfenster auf.'
          : gespraech.fehler;

  let lage: string;
  if (mikrofon.art === 'an') lage = gespraech.spricht ? 'Hört zu …' : 'Mikrofon an';
  else if (mikrofon.art === 'startet') lage = 'Mikrofon startet …';
  else lage = 'Mikrofon aus';

  return (
    <section className="gespraech gespraech--arzt" aria-label="Dolmetscher">
      <header className="gespraech__kopf">
        <span
          className="gespraech__lage"
          data-lage={mikrofon.art === 'an' ? (gespraech.spricht ? 'spricht' : 'hoert') : 'aus'}
          role="status"
        >
          {mikrofon.art === 'an' ? (
            <Mic size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <MicOff size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
          {lage}
        </span>
        <span className="gespraech__sprachen">
          {patient === 'de' ? 'Sprache des Patienten fehlt' : `Deutsch ⇄ ${sprache.name}`}
        </span>
        <button type="button" className="gespraech__knopf" onClick={beiLeeren} disabled={zeilen.length === 0}>
          <Trash2 size={15} strokeWidth={1.75} aria-hidden="true" />
          Leeren
        </button>
        <button type="button" className="gespraech__knopf" onClick={beiAus}>
          <X size={15} strokeWidth={1.75} aria-hidden="true" />
          Ausschalten
          <kbd>D</kbd>
        </button>
      </header>

      {stoerung && (
        <p className="gespraech__stoerung" role="alert">
          <TriangleAlert size={16} strokeWidth={1.75} aria-hidden="true" />
          {stoerung}
        </p>
      )}

      {!stoerung && sprache.eingeschraenkt && (
        <p className="gespraech__stoerung" role="note">
          <TriangleAlert size={16} strokeWidth={1.75} aria-hidden="true" />
          {sprache.name}: Erkennung und Übersetzung sind bei dieser Sprache unsicher. Kurze Sätze
          sprechen und Wichtiges rückfragen.
        </p>
      )}

      {zeilen.length === 0 ? (
        !stoerung && (
          <p className="gespraech__leer">
            Einfach sprechen. Nach jeder Sprechpause erscheint hier, was gehört wurde, und die
            Übersetzung – beim Patienten in seiner Sprache.
          </p>
        )
      ) : (
        <ul className="gespraech__liste" ref={liste}>
          {zeilen.map((zeile, i) => (
            <li key={zeile.id} className="gespraech__reihe">
              <ul>
                <Aeusserung zeile={zeile} blick="arzt" />
              </ul>
              {zeile.sprecher && i >= zeilen.length - TAUSCHBAR && (
                <button
                  type="button"
                  className="gespraech__tausch"
                  title={
                    zeile.sprecher === 'arzt'
                      ? `Das hat der Patient gesagt (${sprache.name})`
                      : 'Das habe ich gesagt (Deutsch)'
                  }
                  aria-label="Falsch zugeordnet: anderer Sprecher"
                  onClick={() => beiTausch(zeile.id)}
                >
                  <ArrowLeftRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
