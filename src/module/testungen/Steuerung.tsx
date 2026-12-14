import './steuerung.css';
import { useEffect, useState, type ComponentType } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCopy,
  Info,
  MonitorPlay,
  Printer,
  Ruler,
  X,
} from 'lucide-react';
import type { SteuerungProps } from '../../kern/typen';
import type { Bewertung, TestZustand } from './index';
import {
  AMSLER_PX,
  MESSBALKEN_PX,
  PHQ_FRAGEN,
  PHQ_SCHLUSSANTWORTEN,
  PX_PRO_MM_VORGABE,
  TAFEL_ARTEN,
  TESTS,
  VISUS_STUFEN,
  amslerAbstandCm,
  findeTest,
  richtungenFuer,
  seitenVon,
  strichMm,
  type Auge,
  type TestId,
} from './daten';
import { tafel } from './tafeln';
import { zeichenJeZeile } from './Buehne';
import { liesPxProMm, merkePxProMm } from './kalibrierung';
import {
  AUGEN,
  SHULMAN,
  TAFEL_NAME,
  amslerZeile,
  farbErgebnis,
  phqErgebnis,
  uhrZeile,
  visusText,
  visusZeile,
} from './SteuerungAuswertung';

// Der Roboter gehört zur Praxisfassung: In der öffentlichen Demo ist diese Datei leer
// (werkzeuge/gesperrt.txt), und der Knopf fehlt.
const Vortragspult = Object.values(
  import.meta.glob<{ Vortragspult?: ComponentType<SteuerungProps<TestZustand>> }>(
    '../../privat/module/roboter/VortragspultTestungen.tsx',
    { eager: true },
  ),
)[0]?.Vortragspult;

type Aendern = SteuerungProps<TestZustand>['aendern'];

export function Steuerung({ zustand, aendern }: SteuerungProps<TestZustand>) {
  const test = findeTest(zustand.test);
  const seiten = test ? seitenVon(test.id) : [];
  const seite = Math.min(zustand.seite, Math.max(0, seiten.length - 1));

  // Die gemessene Bildschirmgröße dieses Geräts in die Sitzung übernehmen.
  useEffect(() => {
    if (zustand.pxProMm === null) {
      const gemerkt = liesPxProMm();
      if (gemerkt !== null) aendern({ pxProMm: gemerkt });
    }
  }, [zustand.pxProMm, aendern]);

  const oeffne = (id: TestId) =>
    aendern((alt) => ({
      ...alt,
      test: alt.test === id ? null : id,
      seite: 0,
      zeige: null,
      kalibrieren: false,
      saat: alt.test === id ? alt.saat : Math.floor(Math.random() * 1e9),
    }));

  const blaettere = (nr: number) =>
    aendern({ seite: Math.max(0, Math.min(seiten.length - 1, nr)), zeige: null });

  return (
    <div className="tests">
      <section aria-labelledby="tests-wahl">
        <h2 id="tests-wahl">Test wählen</h2>
        <div className="tests__wahl">
          {TESTS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="knopf tests__testknopf"
              aria-pressed={zustand.test === t.id}
              onClick={() => oeffne(t.id)}
            >
              <span>{t.name}</span>
              <small>{t.zusatz}</small>
            </button>
          ))}
        </div>
      </section>

      {test && (
        <section aria-labelledby="tests-ablauf">
          <h2 id="tests-ablauf">{test.name}</h2>

          <p className="tests__laeuft" role="status">
            <MonitorPlay size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>
              Der Patient sieht <strong>{seiten[seite]?.titel}</strong>
              {seiten.length > 1 && ` (${seite + 1} von ${seiten.length})`}.
            </span>
            <button type="button" className="knopf" onClick={() => oeffne(test.id)}>
              Test schließen
            </button>
          </p>

          {seite === 0 && Vortragspult && <Vortragspult zustand={zustand} aendern={aendern} />}

          <div className="tests__blaettern">
            <button
              type="button"
              className="knopf"
              disabled={seite === 0}
              onClick={() => blaettere(seite - 1)}
            >
              <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
              Zurück
            </button>
            <button
              type="button"
              className="knopf knopf--haupt"
              disabled={seite >= seiten.length - 1}
              onClick={() => blaettere(seite + 1)}
            >
              {seite === 0 ? 'Test beginnen' : 'Weiter'}
              <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
            {seiten.length > 3 && (
              <div className="tests__seiten" role="group" aria-label="Seite wählen">
                {seiten.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    className="tests__seitenknopf"
                    aria-pressed={i === seite}
                    title={s.titel}
                    onClick={() => blaettere(i)}
                  >
                    {i === 0 ? 'A' : s.id === 'ende' ? '✓' : i}
                  </button>
                ))}
              </div>
            )}
          </div>

          {test.id === 'farbsehen' && <Farbsehen zustand={zustand} aendern={aendern} />}
          {test.id === 'sehschaerfe' && <Sehschaerfe zustand={zustand} aendern={aendern} />}
          {test.id === 'amsler' && <Amsler zustand={zustand} aendern={aendern} />}
          {test.id === 'uhrentest' && <Uhrentest zustand={zustand} aendern={aendern} />}
          {test.id === 'phq9' && <Phq zustand={zustand} aendern={aendern} />}
        </section>
      )}

      {(test?.id === 'sehschaerfe' || test?.id === 'amsler') && (
        <Einrichten zustand={zustand} aendern={aendern} />
      )}

      <footer className="tests__quellen">
        <p>
          <strong>Grenzen.</strong> Alle Tests sind Screenings. Farben und Größen hängen vom
          Bildschirm ab; Farbtafeln sind selbst erzeugt (nach dem Prinzip von Ishihara), nicht die
          geprüften Originale. Uhrentest nach Shulman (Auswertung 1–6, ab 3 auffällig). PHQ-9:
          deutsche Fassung PHQ-D (Löwe et al. 2002), frei nutzbar; die Übersetzungen am
          Patientenbildschirm sind maschinell und nicht die validierten Fassungen.
        </p>
      </footer>
    </div>
  );
}

// ---------- Ergebnis zum Kopieren ----------

function Ergebnis({ zeile, kopf = 'Für die Dokumentation' }: { zeile: string; kopf?: string }) {
  const [kopiert, setKopiert] = useState(false);
  useEffect(() => setKopiert(false), [zeile]);
  if (!zeile) return null;
  const kopiere = async () => {
    try {
      await navigator.clipboard.writeText(zeile);
      setKopiert(true);
    } catch {
      setKopiert(false);
    }
  };
  return (
    <div className="tests__ergebnis">
      <p className="tests__ergebniskopf">{kopf}</p>
      <p className="tests__ergebniszeile">{zeile}</p>
      <button type="button" className="knopf" onClick={kopiere}>
        {kopiert ? (
          <Check size={18} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <ClipboardCopy size={18} strokeWidth={1.75} aria-hidden="true" />
        )}
        {kopiert ? 'Kopiert' : 'Kopieren'}
      </button>
    </div>
  );
}

// ---------- Farbsehtest ----------

const BEWERTUNGEN: { id: Bewertung; name: string }[] = [
  { id: 'richtig', name: 'Richtig' },
  { id: 'falsch', name: 'Falsch' },
  { id: 'keine', name: 'Keine Zahl' },
];

function Farbsehen({ zustand, aendern }: { zustand: TestZustand; aendern: Aendern }) {
  const ergebnis = farbErgebnis(zustand.farbe);
  const bewerte = (nr: number, b: Bewertung) =>
    aendern((alt) => {
      const farbe = [...alt.farbe];
      farbe[nr] = farbe[nr] === b ? null : b;
      // Bewertet die Praxis die gezeigte Tafel, kommt gleich die nächste.
      const gezeigt = alt.seite === nr + 1;
      const seite = gezeigt && farbe[nr] ? Math.min(TAFEL_ARTEN.length, alt.seite + 1) : alt.seite;
      return { ...alt, farbe, seite };
    });

  return (
    <div className="tests__teil">
      <p className="tests__hilfe">
        Der Patient sagt die Zahl; hier die richtige Zahl und die Bewertung. Nach dem Bewerten der
        gezeigten Tafel kommt die nächste.
      </p>
      <ul className="tests__tafeln">
        {TAFEL_ARTEN.map((art, i) => (
          <li key={i} data-gezeigt={zustand.seite === i + 1}>
            <button type="button" className="tests__tafelnr" onClick={() => aendern({ seite: i + 1 })}>
              {i + 1}
            </button>
            <span className="tests__tafelart">{TAFEL_NAME[art]}</span>
            <strong className="tests__zahl">{tafel(zustand.saat, i).zahl}</strong>
            <span className="tests__bewertung">
              {BEWERTUNGEN.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className="knopf tests__klein"
                  aria-pressed={zustand.farbe[i] === b.id}
                  onClick={() => bewerte(i, b.id)}
                >
                  {b.name}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="tests__zeile">
        <button
          type="button"
          className="knopf"
          onClick={() =>
            aendern({ saat: Math.floor(Math.random() * 1e9), farbe: [], seite: Math.min(zustand.seite, 1) })
          }
        >
          Neue Tafeln erzeugen
        </button>
      </div>
      <p className="tests__urteil">{ergebnis.urteil}</p>
      <Ergebnis zeile={ergebnis.zeile} />
    </div>
  );
}

// ---------- Sehtest ----------

const ABSTAENDE = [2, 2.5, 3, 4, 5];

function Pfeil({ grad }: { grad: number }) {
  return (
    <ArrowRight
      size={22}
      strokeWidth={2.25}
      style={{ transform: `rotate(${grad}deg)` }}
      aria-label={`${grad} Grad`}
    />
  );
}

function Sehschaerfe({ zustand, aendern }: { zustand: TestZustand; aendern: Aendern }) {
  const pxProMm = zustand.pxProMm ?? PX_PRO_MM_VORGABE;
  const stufe = Math.min(VISUS_STUFEN.length - 1, Math.max(0, zustand.stufe));
  const g = strichMm(VISUS_STUFEN[stufe], zustand.abstand) * pxProMm;
  const anzahl = zeichenJeZeile(g);
  const richtungen = richtungenFuer(zustand.saat, stufe, zustand.zeichen, anzahl);
  const zeigen = zustand.seite === 1;

  const geschafft = () =>
    aendern((alt) => ({
      ...alt,
      visus: { ...alt.visus, [alt.auge]: Math.max(alt.visus[alt.auge] ?? -1, stufe) },
      stufe: Math.min(VISUS_STUFEN.length - 1, stufe + 1),
      seite: 1,
    }));
  const nichtGeschafft = () =>
    aendern((alt) => ({ ...alt, visus: { ...alt.visus, [alt.auge]: alt.visus[alt.auge] ?? -1 } }));

  return (
    <div className="tests__teil">
      <Wahl
        name="Auge"
        optionen={AUGEN.map((a) => ({ id: a.id, name: a.name }))}
        wert={zustand.auge}
        setze={(auge) => aendern({ auge: auge as Auge, stufe: 0 })}
      />
      <Wahl
        name="Zeichen"
        optionen={[
          { id: 'landolt', name: 'Landolt-Ringe' },
          { id: 'e', name: 'E-Haken (Kinder)' },
        ]}
        wert={zustand.zeichen}
        setze={(zeichen) => aendern({ zeichen: zeichen as TestZustand['zeichen'] })}
      />
      <Wahl
        name="Abstand"
        optionen={ABSTAENDE.map((m) => ({ id: String(m), name: `${String(m).replace('.', ',')} m` }))}
        wert={String(zustand.abstand)}
        setze={(m) => aendern({ abstand: Number(m) })}
      />

      <div className="tests__feld">
        <span className="tests__marke">Stufe</span>
        <div className="tests__wahlreihe">
          {VISUS_STUFEN.map((_, i) => (
            <button
              key={i}
              type="button"
              className="knopf tests__klein tests__stufe"
              aria-pressed={i === stufe}
              onClick={() => aendern({ stufe: i, seite: 1 })}
            >
              {visusText(i)}
            </button>
          ))}
        </div>
      </div>

      {zeigen ? (
        <div className="tests__richtungen" aria-label="Richtige Antworten von links nach rechts">
          <span className="tests__marke">Lösung</span>
          <span className="tests__pfeile">
            {richtungen.map((r, i) => (
              <Pfeil key={i} grad={r} />
            ))}
          </span>
          <span className="tests__hilfe">
            {zustand.zeichen === 'e' ? 'Richtung der Balken' : 'Richtung der Lücke'}, von links
          </span>
        </div>
      ) : (
        <p className="tests__hilfe">Mit „Test beginnen“ erscheinen die Sehzeichen.</p>
      )}

      {g < 2 && (
        <p className="meldung">
          <AlertTriangle size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>
            Diese Stufe ist auf dem Bildschirm kaum darstellbar (Strich unter 2 Pixel). Größeren
            Abstand wählen.
          </span>
        </p>
      )}

      <div className="tests__zeile">
        <button type="button" className="knopf knopf--haupt" disabled={!zeigen} onClick={geschafft}>
          <Check size={18} strokeWidth={1.75} aria-hidden="true" />
          Gelesen (3 von 5), kleiner
        </button>
        <button type="button" className="knopf" disabled={!zeigen} onClick={nichtGeschafft}>
          <X size={18} strokeWidth={1.75} aria-hidden="true" />
          Nicht mehr gelesen
        </button>
        <button
          type="button"
          className="knopf"
          onClick={() => aendern({ stufe: 0, saat: zustand.saat + 1 })}
        >
          Neu mischen
        </button>
      </div>

      <dl className="tests__visus">
        {AUGEN.map((a) => (
          <div key={a.id}>
            <dt>{a.name}</dt>
            <dd>
              {visusText(zustand.visus[a.id])}
              {zustand.visus[a.id] !== undefined && (
                <button
                  type="button"
                  className="tests__weg"
                  aria-label={`Ergebnis ${a.name} löschen`}
                  onClick={() =>
                    aendern((alt) => {
                      const visus = { ...alt.visus };
                      delete visus[a.id];
                      return { ...alt, visus };
                    })
                  }
                >
                  <X size={14} strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <Ergebnis zeile={visusZeile(zustand)} />
    </div>
  );
}

// ---------- Amsler-Gitter ----------

function Amsler({ zustand, aendern }: { zustand: TestZustand; aendern: Aendern }) {
  const pxProMm = zustand.pxProMm ?? PX_PRO_MM_VORGABE;
  const kante = AMSLER_PX / pxProMm;
  return (
    <div className="tests__teil">
      <Wahl
        name="Auge"
        optionen={AUGEN.filter((a) => a.id !== 'beide').map((a) => ({ id: a.id, name: a.name }))}
        wert={zustand.auge === 'beide' ? 'rechts' : zustand.auge}
        setze={(auge) => aendern({ auge: auge as Auge })}
      />
      <p className="tests__hilfe">
        Gitter {Math.round(kante / 10)} cm groß; aus {amslerAbstandCm(kante)} cm Abstand ist jedes
        Kästchen ein Grad (zusammen 20 Grad). Zeigt der Patient auf eine Stelle: in die Vorschau
        klicken setzt den Leuchtpunkt.
      </p>
      <dl className="tests__visus">
        {AUGEN.filter((a) => a.id !== 'beide').map((a) => (
          <div key={a.id}>
            <dt>{a.name}</dt>
            <dd className="tests__wahlreihe">
              {(['unauffaellig', 'auffaellig'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  className="knopf tests__klein"
                  aria-pressed={zustand.amsler[a.id] === b}
                  onClick={() =>
                    aendern((alt) => ({
                      ...alt,
                      amsler: { ...alt.amsler, [a.id]: alt.amsler[a.id] === b ? undefined : b },
                    }))
                  }
                >
                  {b === 'auffaellig' ? 'Verzerrt oder Lücke' : 'Unauffällig'}
                </button>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="tests__hilfe">
        Das Gitter zum Mitnehmen (für die Selbstkontrolle zu Hause) steht im Handzettel.
      </p>
      <Ergebnis zeile={amslerZeile(zustand)} />
    </div>
  );
}

// ---------- Uhrentest ----------

function druckeBlatt() {
  const fenster = window.open('', '_blank', 'width=800,height=1000');
  if (!fenster) return;
  fenster.document.write(`<!doctype html><html lang="de"><head><meta charset="utf-8">
<title>Uhrentest</title>
<style>
  @page { size: A4; margin: 18mm; }
  body { font-family: Arial, sans-serif; margin: 0; color: #1c2833; }
  .kopf { display: flex; gap: 12mm; font-size: 11pt; }
  .kopf span { flex: 1; border-bottom: 0.3mm solid #1c2833; padding-bottom: 6mm; }
  .kreis { width: 120mm; height: 120mm; margin: 40mm auto 0; border: 0.6mm solid #1c2833; border-radius: 50%; }
</style></head><body>
<div class="kopf"><span>Name</span><span>Datum</span></div>
<div class="kreis"></div>
<script>window.onload = () => { window.print(); };<\/script>
</body></html>`);
  fenster.document.close();
}

function Uhrentest({ zustand, aendern }: { zustand: TestZustand; aendern: Aendern }) {
  return (
    <div className="tests__teil">
      <div className="tests__zeile">
        <button type="button" className="knopf" onClick={druckeBlatt}>
          <Printer size={18} strokeWidth={1.75} aria-hidden="true" />
          Blatt mit Kreis drucken
        </button>
      </div>
      <p className="tests__hilfe">
        Ohne Uhr im Blickfeld zeichnen lassen. Auswertung nach Shulman:
      </p>
      <ul className="tests__shulman">
        {SHULMAN.map((s) => (
          <li key={s.punkte}>
            <button
              type="button"
              className="tests__shulmanknopf"
              aria-pressed={zustand.uhr === s.punkte}
              onClick={() => aendern({ uhr: zustand.uhr === s.punkte ? null : s.punkte })}
            >
              <strong>{s.punkte}</strong>
              <span>
                <b>{s.name}</b>
                <small>{s.text}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Ergebnis zeile={uhrZeile(zustand.uhr)} />
    </div>
  );
}

// ---------- PHQ-9 ----------

const PHQ_KURZ = [
  'Interesse, Freude',
  'Niedergeschlagenheit',
  'Schlaf',
  'Müdigkeit, Energie',
  'Appetit',
  'Selbstwert',
  'Konzentration',
  'Verlangsamt / unruhig',
  'Todes-, Selbstverletzungsgedanken',
];

function Phq({ zustand, aendern }: { zustand: TestZustand; aendern: Aendern }) {
  const ergebnis = phqErgebnis(zustand.phq);
  const setze = (nr: number, wert: number) =>
    aendern((alt) => {
      const phq = [...alt.phq];
      phq[nr] = phq[nr] === wert ? null : wert;
      const gezeigt = alt.seite === nr + 1;
      const seite = gezeigt && phq[nr] !== null ? alt.seite + 1 : alt.seite;
      return { ...alt, phq, seite };
    });

  const zeilen = [...PHQ_KURZ.map((k) => ({ name: k, antworten: ['0', '1', '2', '3'] })), {
    name: 'Beeinträchtigung im Alltag',
    antworten: PHQ_SCHLUSSANTWORTEN.map((a) => a.replace(' erschwert', '')),
  }];

  return (
    <div className="tests__teil">
      <p className="tests__hilfe">
        0 = überhaupt nicht, 1 = an einzelnen Tagen, 2 = an mehr als der Hälfte der Tage, 3 =
        beinahe jeden Tag. Im Tablet-Modus tippt der Patient selbst.
      </p>
      <ol className="tests__phq">
        {zeilen.map((z, i) => (
          <li key={z.name} data-gezeigt={zustand.seite === i + 1} data-warn={i === 8}>
            <button type="button" className="tests__tafelnr" onClick={() => aendern({ seite: i + 1 })}>
              {i + 1}
            </button>
            <span className="tests__phqname" title={i < 9 ? PHQ_FRAGEN[i] : undefined}>
              {z.name}
            </span>
            <span className="tests__bewertung">
              {z.antworten.map((a, wert) => (
                <button
                  key={a}
                  type="button"
                  className="knopf tests__klein"
                  aria-pressed={zustand.phq[i] === wert}
                  onClick={() => setze(i, wert)}
                >
                  {a}
                </button>
              ))}
            </span>
          </li>
        ))}
      </ol>

      {ergebnis.suizid && (
        <p className="meldung tests__alarm" role="alert">
          <AlertTriangle size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>
            Frage 9 positiv: Todes- oder Selbstverletzungsgedanken direkt ansprechen und
            Suizidalität klären – unabhängig von der Gesamtpunktzahl.
          </span>
        </p>
      )}
      <p className="tests__urteil">
        <strong>{ergebnis.summe} Punkte</strong> – {ergebnis.schwere}
        <span className="tests__hilfe">
          {' '}
          (0–4 minimal, 5–9 leicht, 10–14 mittelgradig, 15–19 ausgeprägt, 20–27 schwer; ab 10
          Hinweis auf eine depressive Störung)
        </span>
      </p>
      <Ergebnis zeile={ergebnis.beantwortet > 0 ? ergebnis.zeile : ''} />
    </div>
  );
}

// ---------- Bildschirm einrichten ----------

function Einrichten({ zustand, aendern }: { zustand: TestZustand; aendern: Aendern }) {
  const [cm, setCm] = useState('');
  const zahl = Number(cm.replace(',', '.'));
  const gueltig = Number.isFinite(zahl) && zahl >= 10 && zahl <= 400;
  const uebernehme = () => {
    if (!gueltig) return;
    const wert = MESSBALKEN_PX / (zahl * 10);
    merkePxProMm(wert);
    aendern({ pxProMm: wert, kalibrieren: false });
    setCm('');
  };
  return (
    <section aria-labelledby="tests-einrichten" className="tests__einrichten">
      <h2 id="tests-einrichten">Bildschirm einrichten</h2>
      {zustand.pxProMm ? (
        <p className="tests__hilfe">
          Eingerichtet: Der Messbalken ist {(MESSBALKEN_PX / zustand.pxProMm / 10).toFixed(1).replace('.', ',')} cm
          lang. Gilt für diesen Browser.
        </p>
      ) : (
        <p className="meldung">
          <Info size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>
            Noch nicht eingerichtet: Die Größen gelten für einen 24-Zoll-Bildschirm. Für einen
            genauen Sehtest einmal den Messbalken nachmessen.
          </span>
        </p>
      )}
      <div className="tests__zeile">
        <button
          type="button"
          className="knopf"
          aria-pressed={zustand.kalibrieren}
          onClick={() => aendern({ kalibrieren: !zustand.kalibrieren })}
        >
          <Ruler size={18} strokeWidth={1.75} aria-hidden="true" />
          {zustand.kalibrieren ? 'Messbalken ausblenden' : 'Messbalken zeigen'}
        </button>
        {zustand.kalibrieren && (
          <label className="tests__cm">
            <span>Balken am Patientenbildschirm gemessen:</span>
            <input
              type="text"
              inputMode="decimal"
              value={cm}
              placeholder="z. B. 44,2"
              onChange={(e) => setCm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && uebernehme()}
            />
            <span>cm</span>
            <button type="button" className="knopf knopf--haupt" disabled={!gueltig} onClick={uebernehme}>
              Übernehmen
            </button>
          </label>
        )}
        {zustand.pxProMm && !zustand.kalibrieren && (
          <button
            type="button"
            className="knopf"
            onClick={() => {
              merkePxProMm(null);
              aendern({ pxProMm: null });
            }}
          >
            Messung verwerfen
          </button>
        )}
      </div>
    </section>
  );
}

// ---------- Hilfsbaustein ----------

function Wahl({
  name,
  optionen,
  wert,
  setze,
}: {
  name: string;
  optionen: { id: string; name: string }[];
  wert: string;
  setze: (id: string) => void;
}) {
  return (
    <div className="tests__feld" role="group" aria-label={name}>
      <span className="tests__marke">{name}</span>
      <div className="tests__wahlreihe">
        {optionen.map((o) => (
          <button
            key={o.id}
            type="button"
            className="knopf tests__klein"
            aria-pressed={wert === o.id}
            onClick={() => setze(o.id)}
          >
            {o.name}
          </button>
        ))}
      </div>
    </div>
  );
}
