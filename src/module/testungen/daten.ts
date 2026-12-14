// Inhalte des Moduls Testungen, soweit sie der Patient sieht (Bühne, Handzettel). Alles, was nur
// die Steuerung braucht (Auswertung, Bewertungsstufen), steht in SteuerungAuswertung.ts und wird
// deshalb nicht übersetzt.

export type TestId = 'farbsehen' | 'sehschaerfe' | 'amsler' | 'uhrentest' | 'phq9';

export interface Test {
  id: TestId;
  name: string;
  zusatz: string;
  /** Weitere Suchwörter. */
  begriffe: string;
  /** Erklärung vor dem Test: ein Satz je Punkt, der Roboter zeigt auf „satz-N“. */
  anleitung: string[];
  /** Hervorgehobener Hinweis unter der Anleitung (oder leer). */
  hinweis: string;
}

export const TESTS: Test[] = [
  {
    id: 'farbsehen',
    name: 'Farbsehtest',
    zusatz: 'Farbtafeln mit versteckten Zahlen',
    begriffe: 'Ishihara pseudoisochromatische Tafeln Rot-Grün-Schwäche Farbenblindheit Daltonismus Farbsinn',
    anleitung: [
      'Sie sehen gleich Kreise aus vielen bunten Punkten.',
      'In den meisten Kreisen versteckt sich eine Zahl.',
      'Sagen Sie uns bitte, welche Zahl Sie erkennen. Sehen Sie keine, sagen Sie einfach „keine“.',
      'Schauen Sie jede Tafel nur kurz an, etwa drei Sekunden.',
      'Brille oder Kontaktlinsen bitte aufbehalten.',
    ],
    hinweis:
      'Ein Bildschirm zeigt Farben nicht so genau wie gedruckte Tafeln. Das Ergebnis ist ein erster Hinweis, kein Befund.',
  },
  {
    id: 'sehschaerfe',
    name: 'Sehtest',
    zusatz: 'Sehschärfe für die Ferne',
    begriffe: 'Visus Sehschärfe Landolt-Ring Landolt E-Haken Snellen Sehprobe Fernvisus J1 Kinder',
    anleitung: [
      'Bitte setzen oder stellen Sie sich genau in den Abstand, den wir Ihnen zeigen.',
      'Decken Sie ein Auge mit der flachen Hand ab, ohne darauf zu drücken.',
      'Sie sehen Ringe mit einer Lücke oder Zeichen wie ein E. Zeigen Sie mit der Hand, in welche Richtung die Lücke oder die Balken zeigen.',
      'Die Zeichen werden immer kleiner. Wenn Sie unsicher sind, dürfen Sie raten.',
      'Ihre Brille für die Ferne bitte aufbehalten.',
    ],
    hinweis:
      'Ein Sehtest am Bildschirm ersetzt keine Untersuchung beim Augenarzt oder Optiker, etwa für den Führerschein.',
  },
  {
    id: 'amsler',
    name: 'Amsler-Gitter',
    zusatz: 'Prüfung der Netzhautmitte',
    begriffe: 'Makula Makuladegeneration AMD Metamorphopsien Netzhaut Gitter Skotom diabetische Makulopathie',
    anleitung: [
      'Mit diesem Gitter prüfen wir die Mitte Ihres Sehens, die Netzhautmitte (Makula).',
      'Setzen Sie Ihre Lesebrille auf und decken Sie ein Auge ab.',
      'Schauen Sie die ganze Zeit auf den Punkt in der Mitte.',
      'Achten Sie darauf: Sind alle Linien gerade? Sind alle Kästchen gleich groß? Fehlt irgendwo ein Stück, oder ist etwas verschwommen?',
      'Zeigen Sie uns die Stelle, die anders aussieht. Danach prüfen wir das andere Auge.',
    ],
    hinweis:
      'Sehen Sie zu Hause plötzlich verbogene Linien oder einen dunklen Fleck, gehen Sie bitte rasch zum Augenarzt, am besten noch am selben Tag.',
  },
  {
    id: 'uhrentest',
    name: 'Uhrentest',
    zusatz: 'Kurzer Test für Gedächtnis und Planung',
    begriffe: 'Uhrentest nach Shulman Demenz Demenzscreening kognitiv geriatrisches Assessment Clock Drawing',
    anleitung: [
      'Sie bekommen ein Blatt mit einem Kreis und einen Stift.',
      'Bitte zeichnen Sie in den Kreis das Zifferblatt einer Uhr mit allen Zahlen.',
      'Zeichnen Sie dann die Zeiger so ein, dass die Uhr zehn nach elf anzeigt.',
      'Es kommt nicht auf Schönheit an. Lassen Sie sich Zeit.',
      'Wenn Sie fertig sind, legen Sie den Stift hin.',
    ],
    hinweis: '',
  },
  {
    id: 'phq9',
    name: 'Fragebogen zur Stimmung',
    zusatz: 'PHQ-9',
    begriffe: 'PHQ-9 PHQ Gesundheitsfragebogen Depression Depressivität Niedergeschlagenheit Screening Stimmung Fragebogen',
    anleitung: [
      'Dieser Fragebogen fragt, wie es Ihnen in den letzten zwei Wochen ging.',
      'Es gibt neun kurze Fragen und eine Frage zum Schluss.',
      'Zu jeder Frage gibt es vier Antworten, von „überhaupt nicht“ bis „beinahe jeden Tag“.',
      'Sagen oder zeigen Sie uns, welche Antwort am besten passt. Es gibt keine falschen Antworten.',
      'Ihre Antworten bleiben vertraulich und helfen uns, Sie gut zu behandeln.',
    ],
    hinweis: '',
  },
];

export const findeTest = (id: string | null | undefined): Test | undefined =>
  TESTS.find((t) => t.id === id);

// ---------- Seiten je Test ----------

export interface Seite {
  /** Eindeutig innerhalb des Tests; „anleitung“ ist immer die erste. */
  id: string;
  /** Kurzname für Steuerung und Bildliste im Tablet-Modus. */
  titel: string;
}

/** Anzahl der Farbtafeln: eine Probetafel, sechs Rot-Grün-, zwei Blau-Gelb-Tafeln. */
export const TAFEL_ARTEN = ['probe', 'rg', 'rg', 'rg', 'rg', 'rg', 'rg', 'bg', 'bg'] as const;
export type TafelArt = (typeof TAFEL_ARTEN)[number];

/** Sehschärfe in Dezimalstufen, von groß nach klein (DIN EN ISO 8596, gerundete Reihe). */
export const VISUS_STUFEN = [0.1, 0.125, 0.16, 0.2, 0.25, 0.32, 0.4, 0.5, 0.63, 0.8, 1.0, 1.25];

/** Fragen des PHQ-9 (deutsche Fassung PHQ-D nach Löwe, Spitzer, Zipfel, Herzog 2002). */
export const PHQ_EINLEITUNG =
  'Wie oft fühlten Sie sich im Verlauf der letzten zwei Wochen durch die folgenden Beschwerden beeinträchtigt?';

export const PHQ_FRAGEN = [
  'Wenig Interesse oder Freude an Ihren Tätigkeiten',
  'Niedergeschlagenheit, Schwermut oder Hoffnungslosigkeit',
  'Schwierigkeiten, ein- oder durchzuschlafen, oder vermehrter Schlaf',
  'Müdigkeit oder Gefühl, keine Energie zu haben',
  'Verminderter Appetit oder übermäßiges Bedürfnis zu essen',
  'Schlechte Meinung von sich selbst; Gefühl, ein Versager zu sein oder die Familie enttäuscht zu haben',
  'Schwierigkeiten, sich auf etwas zu konzentrieren, zum Beispiel beim Zeitunglesen oder Fernsehen',
  'Waren Ihre Bewegungen oder Ihre Sprache so verlangsamt, dass es auch anderen auffallen würde? Oder waren Sie im Gegenteil „zappelig“ oder ruhelos und hatten dadurch einen stärkeren Bewegungsdrang als sonst?',
  'Gedanken, dass Sie lieber tot wären oder sich Leid zufügen möchten',
];

export const PHQ_ANTWORTEN = [
  'Überhaupt nicht',
  'An einzelnen Tagen',
  'An mehr als der Hälfte der Tage',
  'Beinahe jeden Tag',
];

export const PHQ_SCHLUSSFRAGE =
  'Wenn eines oder mehrere dieser Probleme bei Ihnen vorliegen: Wie sehr haben diese Probleme es Ihnen erschwert, Ihre Arbeit zu erledigen, Ihren Haushalt zu regeln oder mit anderen Menschen zurechtzukommen?';

export const PHQ_SCHLUSSANTWORTEN = [
  'Überhaupt nicht erschwert',
  'Etwas erschwert',
  'Relativ stark erschwert',
  'Sehr stark erschwert',
];

/** Seiten eines Tests in der Reihenfolge, in der man blättert. */
export function seitenVon(id: TestId): Seite[] {
  const anleitung: Seite = { id: 'anleitung', titel: 'Anleitung' };
  switch (id) {
    case 'farbsehen':
      return [
        anleitung,
        ...TAFEL_ARTEN.map((_, i) => ({ id: `tafel-${i + 1}`, titel: `Tafel ${i + 1}` })),
      ];
    case 'sehschaerfe':
      return [anleitung, { id: 'zeichen', titel: 'Sehzeichen' }];
    case 'amsler':
      return [anleitung, { id: 'gitter', titel: 'Gitter' }];
    case 'uhrentest':
      return [anleitung, { id: 'zeichnen', titel: 'Zeichnen' }];
    case 'phq9':
      return [
        anleitung,
        ...PHQ_FRAGEN.map((_, i) => ({ id: `frage-${i + 1}`, titel: `Frage ${i + 1}` })),
        { id: 'frage-10', titel: 'Schlussfrage' },
        { id: 'ende', titel: 'Danke' },
      ];
  }
}

// ---------- Sehzeichen ----------

export type Auge = 'rechts' | 'links' | 'beide';
export type Sehzeichen = 'landolt' | 'e';

/** Richtung der Lücke bzw. der offenen Seite des E, in Grad im Uhrzeigersinn ab „rechts“. */
export const RICHTUNGEN_LANDOLT = [0, 45, 90, 135, 180, 225, 270, 315];
export const RICHTUNGEN_E = [0, 90, 180, 270];

/** Wiederholbarer Zufall aus einer Zahl (mulberry32): Beide Bildschirme rechnen dasselbe. */
export function zufall(saat: number): () => number {
  let a = saat >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Richtungen der Sehzeichen einer Zeile; zwei gleiche stehen nie nebeneinander. */
export function richtungenFuer(saat: number, stufe: number, art: Sehzeichen, anzahl: number) {
  const r = zufall(saat * 131 + stufe * 7919 + (art === 'e' ? 17 : 0));
  const moegliche = art === 'e' ? RICHTUNGEN_E : RICHTUNGEN_LANDOLT;
  const liste: number[] = [];
  while (liste.length < anzahl) {
    const neu = moegliche[Math.floor(r() * moegliche.length)];
    if (neu !== liste[liste.length - 1]) liste.push(neu);
  }
  return liste;
}

/**
 * Strichbreite eines Sehzeichens in Millimetern: Bei Visus 1,0 erscheint die Lücke unter einer
 * Bogenminute. Das ganze Zeichen ist fünfmal so groß.
 */
export function strichMm(visus: number, abstandM: number): number {
  const winkel = ((1 / visus / 60) * Math.PI) / 180;
  return abstandM * 1000 * Math.tan(winkel);
}

/**
 * Pixel der Bühne (1920 × 1080) je Millimeter auf dem Patientenbildschirm. Ohne Messung gilt ein
 * 24-Zoll-Bildschirm im Format 16 : 9 (53,1 cm breit).
 */
export const PX_PRO_MM_VORGABE = 1920 / 531;

/** Länge des Messbalkens auf der Bühne beim Kalibrieren. */
export const MESSBALKEN_PX = 1600;

/** Amsler-Gitter: 20 × 20 Kästchen; aus dem richtigen Abstand ist jedes Kästchen 1 Grad groß. */
export const AMSLER_KAESTCHEN = 20;
export const AMSLER_PX = 960;

/** Abstand in Zentimetern, aus dem das Gitter (Kantenlänge in mm) 20 Grad breit erscheint. */
export function amslerAbstandCm(kanteMm: number): number {
  return Math.round(kanteMm / (2 * Math.tan((10 * Math.PI) / 180)) / 10);
}
