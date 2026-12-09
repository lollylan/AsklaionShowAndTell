import './transkription.css';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  LoaderCircle,
  Mic,
  Pause,
  Play,
  RefreshCw,
  Square,
  Trash2,
  TriangleAlert,
} from 'lucide-react';
import type { Sitzung } from '../kern/sitzung';
import { alsDauer, useAufnahme, useFormatwahl, type Transkript } from './transkription';
import { Normbefunde } from './Normbefunde';

/** Praxisprogramme unter Windows erwarten Zeilenenden mit Wagenrücklauf. */
const fuerZwischenablage = (text: string) =>
  /Win/i.test(navigator.userAgent) ? text.replace(/\r?\n/g, '\r\n') : text;

/**
 * Die Steuerung des Transkriptionsassistenten: immer oben rechts im Arztfenster, egal welches
 * Modul offen ist. Die Leiste zeigt Stand und die Knöpfe für Start, Pause und Beenden; darunter
 * die Normalbefunde zum Anklicken; das aufklappbare Blatt zeigt Format, Notizen, Mitschrift und
 * die fertige Dokumentation.
 */
export function TranskriptSteuerung({
  sitzung,
  transkript,
  verbunden,
}: {
  sitzung: Sitzung;
  transkript: Transkript;
  verbunden: boolean;
}) {
  const { lage } = transkript;
  const [format, waehleFormat] = useFormatwahl(transkript.formate);
  /** Dieses Fenster nimmt auf (oder will es gerade). */
  const [nimmtAuf, setNimmtAuf] = useState(false);
  const [offen, setOffen] = useState(false);
  const stoppe = useCallback(() => setNimmtAuf(false), []);
  const { stand: aufnahme, pegel } = useAufnahme(sitzung, nimmtAuf, format, lage, verbunden, stoppe);

  // Die Uhr läuft zwischen zwei Meldungen des Servers von selbst weiter.
  const [, tick] = useState(0);
  useEffect(() => {
    if (lage !== 'laeuft') return;
    const takt = window.setInterval(() => tick((n) => n + 1), 1000);
    return () => window.clearInterval(takt);
  }, [lage]);
  const sekunden =
    transkript.sekunden + (lage === 'laeuft' ? (Date.now() - transkript.seit) / 1000 : 0);

  // Notizen: hier getippt, mit kurzer Verzögerung zum Server. Nach dem Neuladen kommen sie
  // von dort zurück, „Neue Sitzung“ und „Verwerfen“ leeren sie.
  const [notiz, setNotiz] = useState('');
  const getippt = useRef(false);
  useEffect(() => {
    if (!getippt.current || (lage === 'aus' && transkript.notiz === '')) {
      getippt.current = false;
      setNotiz(transkript.notiz);
    }
    // Nur auf Meldungen des Servers reagieren, nicht auf das eigene Tippen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transkript.seit]);
  useEffect(() => {
    if (!getippt.current) return;
    const zeit = window.setTimeout(() => sitzung.sende({ t: 'transkript-notiz', text: notiz }), 400);
    return () => window.clearTimeout(zeit);
  }, [notiz, sitzung]);

  const [kopiert, setKopiert] = useState(false);
  const kopiere = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(fuerZwischenablage(transkript.ergebnis));
      setKopiert(true);
    } catch {
      setKopiert(false);
    }
  }, [transkript.ergebnis]);
  useEffect(() => setKopiert(false), [transkript.ergebnis]);

  // Ist die Dokumentation fertig: Blatt aufklappen und gleich in die Zwischenablage legen
  // (klappt nur, wenn das Fenster gerade den Fokus hat; sonst bleibt der Knopf).
  const vorher = useRef(lage);
  useEffect(() => {
    if (vorher.current === 'schreibt' && lage === 'fertig' && transkript.ergebnis) {
      setOffen(true);
      void kopiere();
    }
    if (lage === 'schreibt' && vorher.current !== 'schreibt') setOffen(true);
    // Zurückgesetzt (Neue Sitzung, Verwerfen): wieder nur die Leiste.
    if (lage === 'aus' && vorher.current !== 'aus' && !transkript.fehler) setOffen(false);
    vorher.current = lage;
  }, [lage, transkript.ergebnis, transkript.fehler, kopiere]);

  const starte = () => {
    setNimmtAuf(true);
  };
  const pausiere = () => {
    sitzung.sende({ t: 'transkript-pause' });
    setNimmtAuf(false);
  };
  const beende = () => {
    // Die letzten Notizen sollen sicher dabei sein, auch wenn eben erst getippt.
    if (getippt.current) sitzung.sende({ t: 'transkript-notiz', text: notiz });
    sitzung.sende({ t: 'transkript-ende', format });
    setNimmtAuf(false);
  };
  const schreibeNeu = (wunsch?: string) => {
    if (getippt.current) sitzung.sende({ t: 'transkript-notiz', text: notiz });
    sitzung.sende({ t: 'transkript-neu', format, wunsch });
  };

  const [verwerfen, setVerwerfen] = useState(false);
  useEffect(() => {
    if (!verwerfen) return;
    const zeit = window.setTimeout(() => setVerwerfen(false), 4000);
    return () => window.clearTimeout(zeit);
  }, [verwerfen]);
  const verwirf = () => {
    if (!verwerfen) {
      setVerwerfen(true);
      return;
    }
    setVerwerfen(false);
    setNimmtAuf(false);
    getippt.current = false;
    sitzung.sende({ t: 'transkript-leeren' });
  };

  // Die Steuerung ist mit der Leiste der Normalbefunde verschieden hoch (je nach Zahl der
  // Organe): Die Seite darunter rückt um genau diese Höhe nach unten.
  const kasten = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = kasten.current;
    if (!el) return;
    const wurzel = document.documentElement;
    const messe = () => wurzel.style.setProperty('--transkript-hoehe', `${el.offsetHeight}px`);
    const beobachter = new ResizeObserver(messe);
    beobachter.observe(el);
    messe();
    return () => {
      beobachter.disconnect();
      wurzel.style.removeProperty('--transkript-hoehe');
    };
  }, []);

  const [wunsch, setWunsch] = useState('');
  const blattId = useId();
  const startet = nimmtAuf && lage !== 'laeuft';
  const fremd = lage === 'laeuft' && !nimmtAuf; // ein anderes Steuerfenster nimmt auf
  const meldung =
    transkript.fehler ??
    (aufnahme.art === 'fehler'
      ? aufnahme.text
      : aufnahme.art === 'besetzt'
        ? 'Ein anderes Steuerfenster dieses Raums nimmt gerade auf.'
        : null);
  // Ein Problem soll man nicht übersehen: Das Blatt klappt auf und zeigt die Meldung.
  useEffect(() => {
    if (meldung) setOffen(true);
  }, [meldung]);
  const etwasDa = lage !== 'aus' || transkript.text !== '' || notiz !== '';

  return (
    <section ref={kasten} className="transkript" data-lage={startet ? 'startet' : lage} aria-label="Transkriptionsassistent">
      <div className="transkript__leiste">
        <span className="transkript__stand" role="status">
          {meldung && !offen && (
            <TriangleAlert size={16} strokeWidth={2} className="transkript__achtung" aria-label="Es gibt ein Problem" />
          )}
          {lage === 'laeuft' ? (
            <>
              <span className="transkript__pegel" aria-hidden="true">
                <i style={{ scale: `1 ${0.25 + pegel * 0.75}` }} />
                <i style={{ scale: `1 ${0.25 + pegel * 0.55}` }} />
                <i style={{ scale: `1 ${0.25 + pegel * 0.75}` }} />
              </span>
              <span className="transkript__zeit">{alsDauer(sekunden)}</span>
              <span className="transkript__wort">{fremd ? 'läuft woanders' : 'Aufnahme'}</span>
            </>
          ) : lage === 'pause' ? (
            <>
              <Pause size={16} strokeWidth={2} aria-hidden="true" />
              <span className="transkript__zeit">{alsDauer(sekunden)}</span>
              <span className="transkript__wort">Pause</span>
            </>
          ) : lage === 'schreibt' ? (
            <>
              <LoaderCircle size={16} strokeWidth={2} className="transkript__dreh" aria-hidden="true" />
              <span className="transkript__wort">Schreibt …</span>
            </>
          ) : lage === 'fertig' ? (
            <>
              <Check size={16} strokeWidth={2.25} aria-hidden="true" />
              <span className="transkript__wort">Fertig</span>
            </>
          ) : (
            <>
              <Mic size={16} strokeWidth={1.75} aria-hidden="true" />
              <span className="transkript__wort">{startet ? 'Mikrofon startet …' : 'Transkription'}</span>
            </>
          )}
        </span>

        <span className="transkript__knoepfe">
          {(lage === 'aus' || lage === 'fertig') && !startet && (
            <button type="button" className="transkript__knopf transkript__knopf--haupt" onClick={starte} disabled={!verbunden}>
              <Mic size={16} strokeWidth={2} aria-hidden="true" />
              {lage === 'fertig' ? 'Neu' : 'Start'}
            </button>
          )}
          {lage === 'fertig' && transkript.ergebnis && (
            <button type="button" className="transkript__knopf" onClick={kopiere}>
              {kopiert ? <Check size={16} strokeWidth={2} aria-hidden="true" /> : <Copy size={16} strokeWidth={2} aria-hidden="true" />}
              {kopiert ? 'Kopiert' : 'Kopieren'}
            </button>
          )}
          {lage === 'laeuft' && !fremd && (
            <button type="button" className="transkript__knopf" onClick={pausiere}>
              <Pause size={16} strokeWidth={2} aria-hidden="true" />
              Pause
            </button>
          )}
          {lage === 'pause' && (
            <button type="button" className="transkript__knopf" onClick={starte} disabled={!verbunden || startet}>
              <Play size={16} strokeWidth={2} aria-hidden="true" />
              Weiter
            </button>
          )}
          {(lage === 'laeuft' || lage === 'pause') && (
            <button type="button" className="transkript__knopf transkript__knopf--haupt" onClick={beende}>
              <Square size={14} strokeWidth={2.5} aria-hidden="true" />
              Beenden
            </button>
          )}
          <button
            type="button"
            className="transkript__klappe"
            aria-expanded={offen}
            aria-controls={blattId}
            title={offen ? 'Einklappen' : 'Format, Notizen und Mitschrift zeigen'}
            onClick={() => setOffen((o) => !o)}
          >
            <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
            <span className="nur-vorlesen">{offen ? 'Einklappen' : 'Aufklappen'}</span>
          </button>
        </span>
      </div>

      <Normbefunde
        befunde={transkript.normbefunde}
        notiz={notiz}
        gesperrt={lage === 'schreibt'}
        setze={(aendere) => {
          getippt.current = true;
          setNotiz(aendere);
        }}
      />

      {offen && (
        <div className="transkript__blatt" id={blattId}>
          {meldung && (
            <p className="meldung" role="alert">
              <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
              {meldung}
            </p>
          )}

          <label className="transkript__feld">
            <span>Ausgabeformat</span>
            <select value={format} disabled={lage === 'schreibt'} onChange={(e) => waehleFormat(e.target.value)}>
              {transkript.formate.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </label>

          {(lage === 'schreibt' || lage === 'fertig') && (
            <div className="transkript__ergebnis">
              <h3>Dokumentation</h3>
              <pre aria-live="off" aria-busy={lage === 'schreibt'}>
                {transkript.ergebnis || (lage === 'schreibt' ? 'Das Sprachmodell liest die Mitschrift …' : '–')}
              </pre>
              {lage === 'fertig' && transkript.ld && (
                <div className="transkript__ld">
                  <h4>LD geprüft gegen {transkript.ld.katalog}</h4>
                  {transkript.ld.kodes.length > 0 && (
                    <ul>
                      {transkript.ld.kodes.map((k) => (
                        <li key={k.kode} title={k.diagnose ? `Im Gespräch: ${k.diagnose}` : undefined}>
                          <strong>
                            {k.kode}
                            {k.endung}
                          </strong>{' '}
                          {k.titel}
                          {k.art === 'ungeprueft' && <em> – nicht gegen den Klartext geprüft</em>}
                        </li>
                      ))}
                    </ul>
                  )}
                  {transkript.ld.offen.length > 0 && (
                    <p className="meldung" role="alert">
                      <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
                      Ohne passenden ICD-10-Kode, deshalb nicht in LD – bitte von Hand kodieren:{' '}
                      {transkript.ld.offen.join('; ')}
                    </p>
                  )}
                </div>
              )}
              {lage === 'fertig' && (
                <>
                  <div className="transkript__reihe">
                    {transkript.ergebnis && (
                      <button type="button" className="knopf knopf--haupt" onClick={kopiere}>
                        {kopiert ? <Check size={18} strokeWidth={1.75} aria-hidden="true" /> : <Copy size={18} strokeWidth={1.75} aria-hidden="true" />}
                        {kopiert ? 'In der Zwischenablage' : 'Kopieren'}
                      </button>
                    )}
                    <button type="button" className="knopf" onClick={() => schreibeNeu()}>
                      <RefreshCw size={18} strokeWidth={1.75} aria-hidden="true" />
                      {format === transkript.format ? 'Neu schreiben' : 'In diesem Format schreiben'}
                    </button>
                  </div>
                  {transkript.ergebnis && (
                    <form
                      className="transkript__wunsch"
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!wunsch.trim()) return;
                        schreibeNeu(wunsch);
                        setWunsch('');
                      }}
                    >
                      <button type="button" className="transkript__wahl" onClick={() => schreibeNeu('Kürzer fassen.')}>
                        Kürzer
                      </button>
                      <button type="button" className="transkript__wahl" onClick={() => schreibeNeu('Ausführlicher fassen.')}>
                        Ausführlicher
                      </button>
                      <input
                        value={wunsch}
                        maxLength={500}
                        placeholder="Änderungswunsch, z. B. „Blutdruck ergänzen“"
                        aria-label="Änderungswunsch an die Dokumentation"
                        onChange={(e) => setWunsch(e.target.value)}
                      />
                      <button type="submit" className="transkript__wahl" disabled={!wunsch.trim()}>
                        Ändern
                      </button>
                    </form>
                  )}
                </>
              )}
            </div>
          )}

          <label className="transkript__feld">
            <span>Kontext und Notizen</span>
            <textarea
              value={notiz}
              rows={3}
              maxLength={6000}
              disabled={lage === 'schreibt'}
              placeholder="Was das Mikrofon nicht hört: Medikationsplan, Vorbefunde, Untersuchungsbefund …"
              onChange={(e) => {
                getippt.current = true;
                setNotiz(e.target.value);
              }}
            />
          </label>

          <details className="transkript__mitschrift" open={lage === 'laeuft' || lage === 'pause'}>
            <summary>
              Mitschrift
              {transkript.offen > 0 && (
                <span>
                  {transkript.offen === 1 ? 'ein Abschnitt wird erkannt' : `${transkript.offen} Abschnitte werden erkannt`}
                </span>
              )}
            </summary>
            <p>
              {transkript.text ||
                (lage === 'laeuft'
                  ? 'Der Text erscheint abschnittsweise, etwa alle 20 Sekunden.'
                  : 'Noch nichts aufgenommen.')}
            </p>
          </details>

          <div className="transkript__fuss">
            <p>Ton und Text bleiben im Praxisnetz und nur im Arbeitsspeicher. Vor dem Übernehmen prüfen.</p>
            {etwasDa && (
              <button type="button" className="transkript__weg" data-scharf={verwerfen} onClick={verwirf}>
                <Trash2 size={15} strokeWidth={1.75} aria-hidden="true" />
                <span aria-live="polite">{verwerfen ? 'Wirklich alles löschen?' : 'Verwerfen'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
