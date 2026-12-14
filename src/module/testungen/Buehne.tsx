import './buehne.css';
import { memo } from 'react';
import type { BuehneProps } from '../../kern/typen';
import type { TestZustand } from './index';
import {
  AMSLER_KAESTCHEN,
  AMSLER_PX,
  MESSBALKEN_PX,
  PHQ_ANTWORTEN,
  PHQ_EINLEITUNG,
  PHQ_FRAGEN,
  PHQ_SCHLUSSANTWORTEN,
  PHQ_SCHLUSSFRAGE,
  PX_PRO_MM_VORGABE,
  TESTS,
  VISUS_STUFEN,
  amslerAbstandCm,
  findeTest,
  richtungenFuer,
  seitenVon,
  strichMm,
  type Auge,
  type Sehzeichen,
  type Test,
} from './daten';
import { TAFEL_R, tafel } from './tafeln';
import { liesPxProMm } from './kalibrierung';
import { Zeigecursor, useZeigecursor, type Zeigeorte } from '../../buehne/Zeigecursor';

/** Wo die Zeigestellen des Roboters auf der Anleitung liegen. */
const ZEIGEORTE: Zeigeorte = {
  satz: (nr) => `[data-zeig="satz-${nr}"]`,
  warnung: '[data-zeig="warnung"]',
};

type Aendern = BuehneProps<TestZustand>['aendern'];

export function Buehne({ zustand, aendern }: BuehneProps<TestZustand>) {
  const test = findeTest(zustand.test);
  const seiten = test ? seitenVon(test.id) : [];
  const seite = seiten[zustand.seite] ?? seiten[0];
  const anleitung = seite?.id === 'anleitung';
  const pxProMm = zustand.pxProMm ?? liesPxProMm() ?? PX_PRO_MM_VORGABE;
  const { blatt, ort } = useZeigecursor<HTMLDivElement>(
    anleitung ? (zustand.zeige ?? null) : null,
    `${zustand.test}-${zustand.seite}`,
    ZEIGEORTE,
  );

  let inhalt;
  let hell = false;
  if (zustand.kalibrieren) {
    inhalt = <Messbalken />;
    hell = true;
  } else if (!test || !seite) {
    inhalt = <Start />;
  } else if (anleitung) {
    inhalt = <Anleitung test={test} zustand={zustand} pxProMm={pxProMm} />;
  } else if (test.id === 'farbsehen') {
    inhalt = <TafelSeite saat={zustand.saat} nr={zustand.seite - 1} />;
    hell = true;
  } else if (test.id === 'sehschaerfe') {
    inhalt = <Sehzeichenseite zustand={zustand} pxProMm={pxProMm} />;
    hell = true;
  } else if (test.id === 'amsler') {
    inhalt = <AmslerSeite auge={zustand.auge} pxProMm={pxProMm} />;
    hell = true;
  } else if (test.id === 'uhrentest') {
    inhalt = <Zeichnen test={test} />;
  } else {
    inhalt = <PhqSeite zustand={zustand} seiteId={seite.id} aendern={aendern} />;
  }

  return (
    <div className="testbuehne" data-hell={hell} ref={blatt}>
      <div key={`${zustand.test}-${zustand.seite}-${zustand.kalibrieren}`} className="testbuehne__seite">
        {inhalt}
      </div>
      <Zeigecursor ort={ort} />
    </div>
  );
}

function Start() {
  return (
    <div className="teststart">
      <p className="teststart__titel">Kurze Tests für Augen, Gedächtnis und Stimmung</p>
      <ul className="teststart__liste">
        {TESTS.map((t) => (
          <li key={t.id}>{t.name}</li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Anleitung ----------

function Anleitung({
  test,
  zustand,
  pxProMm,
}: {
  test: Test;
  zustand: TestZustand;
  pxProMm: number;
}) {
  return (
    <article className="testanleitung">
      <div className="testanleitung__text">
        <p className="testanleitung__zusatz">{test.zusatz}</p>
        <h2>{test.name}</h2>
        <ol className="testanleitung__schritte">
          {test.anleitung.map((satz, i) => (
            <li key={satz} data-zeig={`satz-${i + 1}`}>
              {satz}
            </li>
          ))}
        </ol>
        {test.hinweis && (
          <p className="testanleitung__hinweis" data-zeig="warnung">
            {test.hinweis}
          </p>
        )}
      </div>
      <div className="testanleitung__bild" aria-hidden="true">
        {test.id === 'farbsehen' && (
          <div className="testanleitung__tafel">
            <TafelBild saat={zustand.saat} nr={0} />
          </div>
        )}
        {test.id === 'sehschaerfe' && (
          <div className="testanleitung__abstand">
            <svg viewBox="-60 -60 120 120" width="300" height="300">
              <Landolt g={20} richtung={45} />
            </svg>
            <p>
              <span>Abstand zum Bildschirm</span>
              <strong data-nicht-uebersetzen="">{meter(zustand.abstand)}</strong>
            </p>
          </div>
        )}
        {test.id === 'amsler' && (
          <div className="testanleitung__abstand">
            <svg viewBox="0 0 200 200" width="360" height="360">
              <Gitter kante={200} />
            </svg>
            <p>
              <span>Abstand zum Bildschirm</span>
              <strong data-nicht-uebersetzen="">
                {`${amslerAbstandCm(AMSLER_PX / pxProMm)} cm`}
              </strong>
            </p>
          </div>
        )}
        {test.id === 'uhrentest' && <BlattMitKreis />}
        {test.id === 'phq9' && (
          <ul className="testanleitung__skala">
            {PHQ_ANTWORTEN.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

const meter = (m: number) => `${String(m).replace('.', ',')} m`;

function BlattMitKreis() {
  return (
    <svg viewBox="0 0 420 520" width="420" height="520" className="testanleitung__blatt">
      <rect x="10" y="10" width="400" height="500" rx="6" fill="#fff" />
      <circle cx="210" cy="250" r="150" fill="none" stroke="#1c2833" strokeWidth="4" />
      {/* Stift */}
      <g transform="translate(300 380) rotate(-40)">
        <rect x="0" y="-11" width="190" height="22" rx="3" fill="#d4713f" />
        <rect x="150" y="-11" width="40" height="22" fill="#8e3a1b" />
        <path d="M0 -11 L-36 0 L0 11 Z" fill="#f3d9b1" />
        <path d="M-24 -4 L-36 0 L-24 4 Z" fill="#1c2833" />
      </g>
    </svg>
  );
}

// ---------- Farbtafeln ----------

const TafelBild = memo(function TafelBild({ saat, nr }: { saat: number; nr: number }) {
  const t = tafel(saat, nr);
  const r = TAFEL_R;
  return (
    <svg viewBox={`${-r - 10} ${-r - 10} ${2 * r + 20} ${2 * r + 20}`} className="testtafel">
      <circle r={r + 6} fill="#f4f1ea" />
      {t.punkte.map((p, i) => (
        <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(1)} fill={p.farbe} />
      ))}
    </svg>
  );
});

function TafelSeite({ saat, nr }: { saat: number; nr: number }) {
  return (
    <div className="testtafelseite">
      <div className="testtafelseite__tafel">
        <TafelBild saat={saat} nr={nr} />
      </div>
      <p className="testtafelseite__frage">Welche Zahl sehen Sie?</p>
    </div>
  );
}

// ---------- Sehzeichen ----------

/** Landolt-Ring: Durchmesser 5 g, Strich und Lücke g; Lücke bei 0 Grad rechts. */
export function Landolt({ g, richtung }: { g: number; richtung: number }) {
  const a = 2.5 * g;
  const i = 1.5 * g;
  return (
    <g transform={`rotate(${richtung})`}>
      <path
        fillRule="evenodd"
        fill="#000"
        d={`M${-a} 0a${a} ${a} 0 1 0 ${2 * a} 0a${a} ${a} 0 1 0 ${-2 * a} 0Z M${-i} 0a${i} ${i} 0 1 0 ${2 * i} 0a${i} ${i} 0 1 0 ${-2 * i} 0Z`}
      />
      <rect x={i - 0.5} y={-g / 2} width={g + 1} height={g} fill="#fff" />
    </g>
  );
}

/** E-Haken: 5 g × 5 g, drei Balken; bei 0 Grad offen nach rechts. */
export function EHaken({ g, richtung }: { g: number; richtung: number }) {
  const h = 2.5 * g;
  return (
    <g transform={`rotate(${richtung})`} fill="#000">
      <rect x={-h} y={-h} width={g} height={5 * g} />
      <rect x={-h} y={-h} width={5 * g} height={g} />
      <rect x={-h} y={-g / 2} width={5 * g} height={g} />
      <rect x={-h} y={h - g} width={5 * g} height={g} />
    </g>
  );
}

/** Wie viele Zeichen in eine Zeile passen (höchstens fünf, Abstand eine Zeichenbreite). */
export function zeichenJeZeile(g: number) {
  return Math.max(1, Math.min(5, Math.floor((1760 / (5 * g) + 1) / 2)));
}

const AUGE_TEXT: Record<Auge, string> = {
  rechts: 'Rechtes Auge: Bitte das linke Auge abdecken.',
  links: 'Linkes Auge: Bitte das rechte Auge abdecken.',
  beide: 'Mit beiden Augen',
};

function Sehzeichenseite({ zustand, pxProMm }: { zustand: TestZustand; pxProMm: number }) {
  const stufe = Math.min(VISUS_STUFEN.length - 1, Math.max(0, zustand.stufe));
  const g = strichMm(VISUS_STUFEN[stufe], zustand.abstand) * pxProMm;
  const art: Sehzeichen = zustand.zeichen;
  const anzahl = zeichenJeZeile(g);
  const richtungen = richtungenFuer(zustand.saat, stufe, art, anzahl);
  const schritt = 10 * g;
  const breite = (anzahl - 1) * schritt + 5 * g;
  return (
    <div className="testsehen">
      <p className="testsehen__auge">{AUGE_TEXT[zustand.auge]}</p>
      <svg
        className="testsehen__zeile"
        width={breite + 4}
        height={5 * g + 4}
        viewBox={`${-2.5 * g - 2} ${-2.5 * g - 2} ${breite + 4} ${5 * g + 4}`}
        role="img"
        aria-label="Sehzeichen"
      >
        {richtungen.map((r, i) => (
          <g key={i} transform={`translate(${i * schritt} 0)`}>
            {art === 'e' ? <EHaken g={g} richtung={r} /> : <Landolt g={g} richtung={r} />}
          </g>
        ))}
      </svg>
    </div>
  );
}

// ---------- Amsler-Gitter ----------

function Gitter({ kante }: { kante: number }) {
  const n = AMSLER_KAESTCHEN;
  const k = kante / n;
  const linien = [];
  for (let i = 0; i <= n; i++) {
    linien.push(<line key={`w${i}`} x1={0} x2={kante} y1={i * k} y2={i * k} />);
    linien.push(<line key={`s${i}`} y1={0} y2={kante} x1={i * k} x2={i * k} />);
  }
  return (
    <g>
      <rect width={kante} height={kante} fill="#fff" />
      <g stroke="#1c2833" strokeWidth={Math.max(1, kante / 480)}>
        {linien}
      </g>
      <circle cx={kante / 2} cy={kante / 2} r={Math.max(3, kante / 90)} fill="#000" />
    </g>
  );
}

function AmslerSeite({ auge, pxProMm }: { auge: Auge; pxProMm: number }) {
  return (
    <div className="testamsler">
      <svg
        width={AMSLER_PX}
        height={AMSLER_PX}
        viewBox={`0 0 ${AMSLER_PX} ${AMSLER_PX}`}
        role="img"
        aria-label="Amsler-Gitter"
      >
        <Gitter kante={AMSLER_PX} />
      </svg>
      <div className="testamsler__rand">
        <p className="testamsler__auge">{AUGE_TEXT[auge]}</p>
        <p>Schauen Sie auf den Punkt in der Mitte.</p>
        <p>
          <span>Abstand zum Bildschirm</span>{' '}
          <strong data-nicht-uebersetzen="">{`${amslerAbstandCm(AMSLER_PX / pxProMm)} cm`}</strong>
        </p>
      </div>
    </div>
  );
}

// ---------- Messbalken zum Einrichten ----------

function Messbalken() {
  const striche = [];
  for (let i = 0; i <= 10; i++) {
    const x = (i / 10) * MESSBALKEN_PX;
    striche.push(<line key={i} x1={x} x2={x} y1={0} y2={i % 5 === 0 ? 70 : 44} />);
  }
  return (
    <div className="testmessung">
      <p>Einen Moment bitte, wir richten den Bildschirm ein.</p>
      <svg
        width={MESSBALKEN_PX + 20}
        height="120"
        viewBox={`-10 -10 ${MESSBALKEN_PX + 20} 120`}
        aria-hidden="true"
      >
        <rect x="0" y="0" width={MESSBALKEN_PX} height="24" fill="#bb4e26" />
        <g stroke="#1c2833" strokeWidth="4">
          {striche}
        </g>
      </svg>
    </div>
  );
}

// ---------- Uhrentest ----------

function Zeichnen({ test }: { test: Test }) {
  return (
    <div className="testzeichnen">
      <p>{test.anleitung[1]}</p>
      <p>{test.anleitung[2]}</p>
    </div>
  );
}

// ---------- PHQ-9 ----------

function PhqSeite({
  zustand,
  seiteId,
  aendern,
}: {
  zustand: TestZustand;
  seiteId: string;
  aendern: Aendern;
}) {
  if (seiteId === 'ende') {
    return (
      <div className="testzeichnen">
        <p>Vielen Dank für Ihre Antworten.</p>
        <p className="testzeichnen__leise">Wir besprechen das Ergebnis gleich gemeinsam.</p>
      </div>
    );
  }
  const nr = Number(seiteId.replace('frage-', '')) - 1;
  const schluss = nr === PHQ_FRAGEN.length;
  const antworten = schluss ? PHQ_SCHLUSSANTWORTEN : PHQ_ANTWORTEN;
  const gewaehlt = zustand.phq[nr] ?? null;

  const waehle = (wert: number) =>
    aendern?.((alt) => {
      const phq = [...alt.phq];
      phq[nr] = wert;
      const seiten = seitenVon('phq9').length;
      return { ...alt, phq, seite: Math.min(seiten - 1, alt.seite + 1) };
    });

  return (
    <div className="testphq">
      <p className="testphq__einleitung">
        {!schluss && <span>{PHQ_EINLEITUNG}</span>}
        <span className="testphq__nummer" data-nicht-uebersetzen="">
          {schluss ? '10' : `${nr + 1} / ${PHQ_FRAGEN.length}`}
        </span>
      </p>
      <h2 className="testphq__frage" data-lang={schluss}>
        {schluss ? PHQ_SCHLUSSFRAGE : PHQ_FRAGEN[nr]}
      </h2>
      <div className="testphq__antworten">
        {antworten.map((a, i) =>
          aendern ? (
            <button
              key={a}
              type="button"
              className="testphq__antwort"
              data-gewaehlt={gewaehlt === i}
              onClick={() => waehle(i)}
            >
              {a}
            </button>
          ) : (
            <div key={a} className="testphq__antwort" data-gewaehlt={gewaehlt === i}>
              {a}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
