import { ClipboardCheck } from 'lucide-react';
import { definiereModul } from '../../kern/typen';
import type { Zeigestelle } from '../../buehne/Zeigecursor';
import { TESTS, VISUS_STUFEN, seitenVon, type Auge, type Sehzeichen, type TestId } from './daten';
import { Steuerung } from './Steuerung';
import { Buehne } from './Buehne';
import { Handzettel } from './Handzettel';

export type Bewertung = 'richtig' | 'falsch' | 'keine';

export interface TestZustand {
  /** Test, der gerade läuft – oder null für die Übersicht. */
  test: TestId | null;
  /** Aufgeschlagene Seite des Tests (seitenVon), ab 0. */
  seite: number;
  /** Saat für Farbtafeln und Richtungen der Sehzeichen: gleiche Saat, gleiche Bilder. */
  saat: number;

  /** Farbsehtest: Antwort je Tafel. */
  farbe: (Bewertung | null)[];

  /** Sehtest und Amsler-Gitter: welches Auge gerade geprüft wird. */
  auge: Auge;
  zeichen: Sehzeichen;
  /** Abstand des Patienten zum Bildschirm in Metern. */
  abstand: number;
  /** Gezeigte Stufe (Index in VISUS_STUFEN). */
  stufe: number;
  /** Ergebnis je Auge: Index der kleinsten gelesenen Stufe, -1 = nicht einmal die größte. */
  visus: Partial<Record<Auge, number>>;

  /** Amsler-Gitter: Befund je Auge. */
  amsler: Partial<Record<Auge, 'unauffaellig' | 'auffaellig'>>;

  /** Uhrentest: Punkte nach Shulman (1 bis 6). */
  uhr: number | null;

  /** PHQ-9: Antwort 0 bis 3 je Frage, an Stelle 9 die Schlussfrage. */
  phq: (number | null)[];

  /**
   * Pixel der Bühne je Millimeter auf dem Patientenbildschirm (Sehtest, Amsler-Gitter). null:
   * nicht gemessen, es gilt eine Vorgabe.
   */
  pxProMm: number | null;
  /** true: Die Bühne zeigt den Messbalken zum Einrichten. */
  kalibrieren: boolean;

  /** Worauf der Roboter gerade zeigt, solange er die Anleitung erklärt – sonst null. */
  zeige?: Zeigestelle | null;
}

export const START: TestZustand = {
  test: null,
  seite: 0,
  saat: 1,
  farbe: [],
  auge: 'rechts',
  zeichen: 'landolt',
  abstand: 3,
  stufe: 0,
  visus: {},
  amsler: {},
  uhr: null,
  phq: [],
  pxProMm: null,
  kalibrieren: false,
  zeige: null,
};

export default definiereModul<TestZustand>({
  id: 'testungen',
  titel: 'Testungen',
  beschreibung:
    'Kurze Tests am Patientenbildschirm: Farbsehtest, Sehtest, Amsler-Gitter, Uhrentest und Fragebogen zur Stimmung (PHQ-9).',
  symbol: ClipboardCheck,
  reihenfolge: 27,
  startZustand: START,
  Steuerung,
  Buehne,
  verzeichnis: {
    art: 'Test',
    eintraege: TESTS.map((t) => ({
      id: t.id,
      titel: t.name,
      zusatz: t.zusatz,
      begriffe: t.begriffe,
    })),
    aktuell: (zustand) => zustand.test,
    oeffne: (id, alt) => ({
      ...alt,
      test: id as TestId,
      seite: 0,
      zeige: null,
      kalibrieren: false,
      saat: alt.test === id ? alt.saat : Math.floor(Math.random() * 1e9),
    }),
    schritte: (id) => {
      const test = id as TestId;
      const seiten = seitenVon(test);
      if (test === 'sehschaerfe') {
        // Im Tablet-Modus blättert man durch die Stufen, jede ein eigenes Bild.
        return [
          { titel: 'Anleitung', setze: (alt: TestZustand) => ({ ...alt, test, seite: 0 }) },
          ...VISUS_STUFEN.map((v, i) => ({
            titel: `Visus ${String(v).replace('.', ',')}`,
            setze: (alt: TestZustand) => ({ ...alt, test, seite: 1, stufe: i }),
          })),
        ];
      }
      return seiten.map((s, i) => ({
        titel: s.titel,
        setze: (alt: TestZustand) => ({ ...alt, test, seite: i, zeige: null }),
      }));
    },
    Handzettel,
  },
});
