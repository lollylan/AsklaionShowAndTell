// Auswertung der Tests für die Steuerung. Liegt in einer Datei mit „Steuerung“ im Namen, damit
// die Texte nicht in die Übersetzung geraten (werkzeuge/sammle_texte.mjs): Sie sieht nur die Praxis.

import type { Bewertung, TestZustand } from './index';
import { PHQ_SCHLUSSANTWORTEN, TAFEL_ARTEN, VISUS_STUFEN, type Auge } from './daten';

export const visusText = (stufe: number | undefined) =>
  stufe === undefined
    ? '–'
    : stufe < 0
      ? 'unter 0,1'
      : VISUS_STUFEN[stufe] === 1
        ? '1,0'
        : String(VISUS_STUFEN[stufe]).replace('.', ',');

export const AUGEN: { id: Auge; name: string; kurz: string }[] = [
  { id: 'rechts', name: 'Rechtes Auge', kurz: 'RA' },
  { id: 'links', name: 'Linkes Auge', kurz: 'LA' },
  { id: 'beide', name: 'Beide Augen', kurz: 'BA' },
];

// ---------- Farbsehtest ----------

export const TAFEL_NAME = { probe: 'Probetafel', rg: 'Rot-Grün', bg: 'Blau-Gelb' } as const;

export function farbErgebnis(farbe: (Bewertung | null)[]) {
  const zaehle = (art: 'rg' | 'bg') => {
    const nr = TAFEL_ARTEN.map((a, i) => (a === art ? i : -1)).filter((i) => i >= 0);
    return {
      gesamt: nr.length,
      beantwortet: nr.filter((i) => farbe[i]).length,
      richtig: nr.filter((i) => farbe[i] === 'richtig').length,
    };
  };
  const rg = zaehle('rg');
  const bg = zaehle('bg');
  const probe = farbe[0] ?? null;
  let urteil: string;
  if (probe === 'falsch' || probe === 'keine') {
    urteil = 'Probetafel nicht erkannt: Test nicht verwertbar (Sehschärfe, Verständnis?).';
  } else if (rg.beantwortet < rg.gesamt || bg.beantwortet < bg.gesamt) {
    urteil = 'Noch nicht alle Tafeln bewertet.';
  } else {
    const teile = [];
    teile.push(
      rg.richtig >= rg.gesamt - 1
        ? 'Rot-Grün unauffällig'
        : 'Hinweis auf Rot-Grün-Schwäche',
    );
    teile.push(bg.richtig === bg.gesamt ? 'Blau-Gelb unauffällig' : 'Hinweis auf Blau-Gelb-Schwäche');
    urteil = teile.join(', ') + '.';
    if (rg.richtig < rg.gesamt - 1 || bg.richtig < bg.gesamt)
      urteil += ' Augenärztliche Abklärung (Anomaloskop) erwägen.';
  }
  const zeile =
    `Farbsehtest (pseudoisochromatische Tafeln am Bildschirm, Screening): ` +
    `Probetafel ${probe === 'richtig' ? 'erkannt' : probe ? 'nicht erkannt' : 'nicht bewertet'}, ` +
    `Rot-Grün ${rg.richtig}/${rg.gesamt}, Blau-Gelb ${bg.richtig}/${bg.gesamt} richtig. ${urteil}`;
  return { rg, bg, urteil, zeile };
}

// ---------- Sehtest ----------

export function visusZeile(z: TestZustand) {
  const teile = AUGEN.filter((a) => z.visus[a.id] !== undefined).map(
    (a) => `${a.kurz} ${visusText(z.visus[a.id])}`,
  );
  if (teile.length === 0) return '';
  return (
    `Visus Ferne (${z.zeichen === 'e' ? 'E-Haken' : 'Landolt-Ringe'}, ${String(z.abstand).replace('.', ',')} m, ` +
    `Bildschirm${z.pxProMm ? '' : ' nicht kalibriert'}): ${teile.join(', ')}.`
  );
}

// ---------- Amsler-Gitter ----------

export function amslerZeile(z: TestZustand) {
  const teile = AUGEN.filter((a) => a.id !== 'beide' && z.amsler[a.id]).map(
    (a) => `${a.kurz} ${z.amsler[a.id] === 'auffaellig' ? 'Metamorphopsien/Skotom angegeben' : 'unauffällig'}`,
  );
  return teile.length ? `Amsler-Gitter: ${teile.join(', ')}.` : '';
}

// ---------- Uhrentest nach Shulman ----------

export const SHULMAN = [
  {
    punkte: 1,
    name: 'Perfekt',
    text: 'Ziffern 1–12 richtig eingezeichnet, zwei Zeiger zeigen die richtige Uhrzeit.',
  },
  {
    punkte: 2,
    name: 'Leichte visuell-räumliche Fehler',
    text: 'Abstände zwischen den Ziffern nicht gleichmäßig, Ziffern außerhalb des Kreises, Blatt gedreht, Linien („Speichen“) zur Orientierung.',
  },
  {
    punkte: 3,
    name: 'Fehlerhafte Uhrzeit bei erhaltener Darstellung',
    text: 'Nur ein Zeiger, „10 nach 11“ als Text, Zeiger auf 10 und 11 oder keine Uhrzeit eingezeichnet.',
  },
  {
    punkte: 4,
    name: 'Mittelgradige visuell-räumliche Desorganisation',
    text: 'Korrektes Einzeichnen der Uhrzeit unmöglich: Ziffern unregelmäßig, vergessen, doppelt, Links-rechts-Umkehr, Ziffern über 12.',
  },
  {
    punkte: 5,
    name: 'Schwere visuell-räumliche Desorganisation',
    text: 'Wie 4, aber stärker ausgeprägt; Zifferblatt kaum noch erkennbar.',
  },
  {
    punkte: 6,
    name: 'Keine Darstellung einer Uhr',
    text: 'Kein Versuch, eine Uhr zu zeichnen, oder keine entfernte Ähnlichkeit (Wörter, Muster).',
  },
];

export function uhrZeile(punkte: number | null) {
  if (punkte === null) return '';
  const s = SHULMAN[punkte - 1];
  return `Uhrentest nach Shulman: ${punkte} Punkt${punkte === 1 ? '' : 'e'} (${s.name}) – ${punkte >= 3 ? 'pathologisch, Hinweis auf kognitive Einschränkung' : 'unauffällig'}.`;
}

// ---------- PHQ-9 ----------

export function phqErgebnis(phq: (number | null)[]) {
  const werte = phq.slice(0, 9);
  const beantwortet = werte.filter((w) => w !== null && w !== undefined).length;
  const summe = werte.reduce<number>((s, w) => s + (w ?? 0), 0);
  const schwere =
    summe <= 4
      ? 'minimal'
      : summe <= 9
        ? 'leicht'
        : summe <= 14
          ? 'mittelgradig'
          : summe <= 19
            ? 'ausgeprägt'
            : 'schwer';
  const suizid = (phq[8] ?? 0) > 0;
  const schluss = phq[9];
  const zeile =
    `PHQ-9: ${summe} Punkte${beantwortet < 9 ? ` (nur ${beantwortet} von 9 Fragen beantwortet)` : ''}, ` +
    `Depressivität ${schwere}` +
    (suizid ? `; Frage 9 (Todes-/Selbstverletzungsgedanken) mit ${phq[8]} beantwortet` : '') +
    (schluss !== null && schluss !== undefined
      ? `; Beeinträchtigung: ${PHQ_SCHLUSSANTWORTEN[schluss].toLowerCase()}`
      : '') +
    '.';
  return { summe, beantwortet, schwere, suizid, zeile };
}
