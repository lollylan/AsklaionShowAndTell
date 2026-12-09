// Freitext und Medikationsänderung: Was der Arzt eintippt, erscheint aufbereitet beim Patienten.
// Anders als in den übrigen Modulen stehen hier eingetippte Texte im Zustand. Sie gehen ohne
// Namen an die Bühne, werden nirgends gespeichert und sind mit „Neue Sitzung“ weg – wie die
// Zahlen in „Werte einordnen“.

export type Ansicht = 'freitext' | 'medikation';

export interface FreitextZustand {
  /** Optionale Überschrift. */
  titel: string;
  text: string;
  /** ICD-Kodes wie „(I10.90 G)“ aus eingefügten Arztbrieftexten ausblenden. */
  ohneKodes: boolean;
}

/** Was mit einem Medikament passiert – Reihenfolge wie auf der Bühne. */
export type Art = 'neu' | 'geaendert' | 'abgesetzt' | 'bleibt';

export const ARTEN: { id: Art; name: string; knopf: string; buehne: string }[] = [
  { id: 'neu', name: 'Neu', knopf: 'Neu ansetzen', buehne: 'Neu dazu' },
  { id: 'geaendert', name: 'Geändert', knopf: 'Ändern', buehne: 'Geändert' },
  { id: 'abgesetzt', name: 'Absetzen', knopf: 'Absetzen', buehne: 'Abgesetzt' },
  { id: 'bleibt', name: 'Bleibt', knopf: 'Weiter wie bisher', buehne: 'Weiter wie bisher' },
];

/** Einnahmezeiten wie im bundeseinheitlichen Medikationsplan. */
export const ZEITEN = ['Morgens', 'Mittags', 'Abends', 'Zur Nacht'] as const;

export interface Dosis {
  /** Morgens, mittags, abends, zur Nacht – wie getippt („1“, „1/2“, „0“). */
  schema: [string, string, string, string];
  /** Statt des Schemas, z. B. „bei Bedarf, höchstens 3 am Tag“ oder „1× pro Woche, montags“. */
  frei: string;
}

export interface MedZeile {
  /** Nur für React und zum Verschieben, ohne Bedeutung. */
  id: string;
  art: Art;
  /** Wirkstoff oder Handelsname. */
  name: string;
  /** Stärke, z. B. „5 mg“. */
  staerke: string;
  /** Neue bzw. gültige Dosierung. */
  dosis: Dosis;
  /** Nur bei „geändert“: wie bisher genommen. */
  vorher: Dosis;
  /** Tablette, Hub, IE … */
  einheit: string;
  /** Wofür (Grund der Einnahme) – bei „abgesetzt“ der Grund des Absetzens. */
  grund: string;
  /** Hinweis zur Einnahme, z. B. „vor dem Frühstück“. */
  hinweis: string;
  /** Aus diesem Medikamentenfavoriten übernommen (favoriten.ts); der Haken dort nimmt sie wieder heraus. */
  favorit?: string;
}

export interface MedikationZustand {
  zeilen: MedZeile[];
}

export const LEERE_DOSIS: Dosis = { schema: ['', '', '', ''], frei: '' };

export const EINHEITEN = [
  'Tablette',
  'Kapsel',
  'Hub',
  'Tropfen',
  'IE',
  'ml',
  'Beutel',
  'Pflaster',
  'Spritze',
  'Zäpfchen',
  'Messlöffel',
];

export function neueZeile(art: Art): MedZeile {
  return {
    id: Math.random().toString(36).slice(2, 9),
    art,
    name: '',
    staerke: '',
    dosis: { schema: ['', '', '', ''], frei: '' },
    vorher: { schema: ['', '', '', ''], frei: '' },
    einheit: '',
    grund: '',
    hinweis: '',
  };
}

/** Getippte Menge hübsch: „1/2“ → „½“, „1,5“ → „1½“, „0“ bleibt „0“. */
export function zeigeMenge(roh: string): string {
  const s = roh.trim().replace(/\s+/g, ' ');
  if (!s) return '';
  const brueche: Record<string, string> = { '1/2': '½', '1/4': '¼', '3/4': '¾', '1/3': '⅓', '2/3': '⅔' };
  if (brueche[s]) return brueche[s];
  const mitKomma = /^(\d+)[,.](5|25|75)$/.exec(s);
  if (mitKomma) {
    const rest = { '5': '½', '25': '¼', '75': '¾' }[mitKomma[2]]!;
    return mitKomma[1] === '0' ? rest : `${mitKomma[1]}${rest}`;
  }
  const gemischt = /^(\d+) (1\/2|1\/4|3\/4)$/.exec(s);
  if (gemischt) return `${gemischt[1]}${brueche[gemischt[2]]}`;
  return s;
}

/** true: Es wird nichts genommen („0“ oder leer). */
export const istNull = (roh: string) => /^\s*(0([,.]0+)?|-|–)?\s*$/.test(roh);

export const hatSchema = (d: Dosis) => d.schema.some((s) => s.trim() !== '');
export const hatDosis = (d: Dosis) => hatSchema(d) || d.frei.trim() !== '';

/** Dosis in einer Zeile für Steuerung und Verlauf: „1-0-½-0“ oder der freie Text. */
export function dosisText(d: Dosis): string {
  if (hatSchema(d)) return d.schema.map((s) => zeigeMenge(s) || '0').join('-');
  return d.frei.trim();
}

/** Zeilen ohne Namen zählen nicht. */
export const gueltigeZeilen = (m: MedikationZustand) => m.zeilen.filter((z) => z.name.trim() !== '');

// ---------- Freitext aufbereiten ----------

export type Block =
  | { art: 'ueberschrift'; text: string }
  | { art: 'absatz'; text: string }
  | { art: 'liste'; punkte: string[]; nummeriert: boolean };

export interface Aufbereitet {
  /** Ein Schlagwort (z. B. der Name einer Krankheit): groß und allein auf der Bühne. */
  schlagwort: boolean;
  bloecke: Block[];
  zeichen: number;
}

const AUFZAEHLUNG = /^\s*(?:[-–—•·*▪►→]|\d{1,2}[.)])\s+/;
const NUMMER = /^\s*\d{1,2}[.)]\s+/;

// ICD-10-Kodes, wie sie in Arztbriefen stehen: „(I10.90 G)“, „[E11.9]“, „I25.13 G“.
// Ohne Klammer nur mit Unterpunkt, damit „Vitamin B12“ stehen bleibt.
const KODE_IN_KLAMMERN = /\s*[([]\s*[A-TV-Z]\d{2}(?:\.[\d-]{1,3})?[!+*†]?(?:\s*[GVZA])?(?:\s*[LRB])?(?:\s*[,;]\s*[A-TV-Z]\d{2}(?:\.[\d-]{1,3})?[!+*†]?(?:\s*[GVZA])?(?:\s*[LRB])?)*\s*[)\]]/g;
const KODE_FREI = /\s*\b[A-TV-Z]\d{2}\.[\d-]{1,3}[!+*†]?(?:\s?[GVZA])?(?:\s?[LRB])?\b/g;

export function ohneKodes(text: string): string {
  return text
    .replace(KODE_IN_KLAMMERN, '')
    .replace(KODE_FREI, '')
    .replace(/[ \t]+$/gm, '');
}

/**
 * Zerlegt eingetippten oder eingefügten Text in Überschriften, Absätze und Listen.
 * Leerzeilen trennen Abschnitte, kurze Zeilen mit Doppelpunkt am Ende werden zu
 * Zwischenüberschriften, den Rest ordnet ordneZeilen.
 */
export function bereiteAuf(f: FreitextZustand): Aufbereitet {
  const roh = (f.ohneKodes ? ohneKodes(f.text) : f.text).replace(/\r\n?/g, '\n').trim();
  const zeichen = roh.length + f.titel.trim().length;

  if (!roh) return { schlagwort: f.titel.trim() !== '', bloecke: [], zeichen };

  const einzeilig = !roh.includes('\n') && roh.length <= 70 && !/[.!?]\s+\S/.test(roh);
  if (einzeilig && !f.titel.trim()) {
    return { schlagwort: true, bloecke: [{ art: 'absatz', text: roh }], zeichen };
  }

  const bloecke: Block[] = [];
  for (const abschnitt of roh.split(/\n\s*\n/)) {
    const zeilen = abschnitt.split('\n').map((z) => z.trim()).filter(Boolean);

    // An Zwischenüberschriften („Beurteilung:“) in Stücke teilen.
    let stueck: string[] = [];
    const stuecke: Array<{ ueberschrift?: string; zeilen: string[] }> = [{ zeilen: stueck }];
    zeilen.forEach((zeile, i) => {
      if (!AUFZAEHLUNG.test(zeile) && /:$/.test(zeile) && zeile.length <= 60 && i < zeilen.length - 1) {
        stueck = [];
        stuecke.push({ ueberschrift: zeile.slice(0, -1).trim(), zeilen: stueck });
      } else {
        stueck.push(zeile);
      }
    });

    for (const s of stuecke) {
      if (s.ueberschrift) bloecke.push({ art: 'ueberschrift', text: s.ueberschrift });
      bloecke.push(...ordneZeilen(s.zeilen));
    }
  }
  return { schlagwort: false, bloecke, zeichen };
}

/** Fügt eine umbrochene Zeile an: Trennstrich vor Kleinbuchstaben fällt weg. */
const haenge = (vorne: string, hinten: string) =>
  /[a-zäöüß]-$/.test(vorne) && /^[a-zäöüß]/.test(hinten) ? vorne.slice(0, -1) + hinten : `${vorne} ${hinten}`;

/**
 * Zeilen eines Stücks ohne Überschrift: Aufzählungszeichen ergeben Listen. Fließtext (lange
 * Zeilen mit Satzenden) wird zu einem Absatz zusammengefügt – aus PDFs eingefügte Arztbriefe
 * sind mitten im Satz umbrochen. Mehrere kurze Zeilen ohne Satzzeichen (etwa eine
 * Diagnosenliste) werden zur Liste.
 */
function ordneZeilen(zeilen: string[]): Block[] {
  const bloecke: Block[] = [];
  let lauf: string[] = [];

  const schliesseLauf = () => {
    if (lauf.length === 0) return;
    const prosa =
      lauf.some((z) => z.length > 60) && lauf.some((z) => /[a-zäöüß]{2}[.!?]["“”)]?(\s|$)/.test(z));
    if (prosa || lauf.length === 1) {
      bloecke.push({ art: 'absatz', text: lauf.reduce(haenge) });
    } else {
      bloecke.push({ art: 'liste', punkte: [...lauf], nummeriert: false });
    }
    lauf = [];
  };

  for (const zeile of zeilen) {
    if (AUFZAEHLUNG.test(zeile)) {
      schliesseLauf();
      const nummeriert = NUMMER.test(zeile);
      const text = zeile.replace(AUFZAEHLUNG, '');
      const letzter = bloecke[bloecke.length - 1];
      if (letzter?.art === 'liste' && letzter.nummeriert === nummeriert) letzter.punkte.push(text);
      else bloecke.push({ art: 'liste', punkte: [text], nummeriert });
      continue;
    }
    // Fortsetzung eines umbrochenen Listenpunkts.
    const letzter = bloecke[bloecke.length - 1];
    if (lauf.length === 0 && letzter?.art === 'liste' && letzter.punkte.length > 0) {
      const vorne = letzter.punkte[letzter.punkte.length - 1];
      if (!/[.:!?;]$/.test(vorne) && (/^[a-zäöüß(]/.test(zeile) || /[-,]$/.test(vorne))) {
        letzter.punkte[letzter.punkte.length - 1] = haenge(vorne, zeile);
        continue;
      }
    }
    lauf.push(zeile);
  }
  schliesseLauf();
  return bloecke;
}

/** Teilt „Das ist *wichtig*“ in normale und hervorgehobene Stücke. */
export function hervorhebungen(text: string): Array<{ text: string; hervor: boolean }> {
  const teile: Array<{ text: string; hervor: boolean }> = [];
  const muster = /\*\*?([^*\n]+?)\*\*?/g;
  let pos = 0;
  for (const treffer of text.matchAll(muster)) {
    if (treffer.index! > pos) teile.push({ text: text.slice(pos, treffer.index), hervor: false });
    teile.push({ text: treffer[1], hervor: true });
    pos = treffer.index! + treffer[0].length;
  }
  if (pos < text.length) teile.push({ text: text.slice(pos), hervor: false });
  return teile;
}

// ---------- Für den Handzettel: Inhalt hinter dem „@“ der Eintrags-id ----------

export function verpackeFreitext(f: FreitextZustand): string | null {
  if (!f.text.trim() && !f.titel.trim()) return null;
  return JSON.stringify({ t: f.titel, x: f.text, k: f.ohneKodes });
}

export function entpackeFreitext(paket: string): FreitextZustand | null {
  try {
    const roh = JSON.parse(paket) as { t?: unknown; x?: unknown; k?: unknown };
    return { titel: String(roh.t ?? ''), text: String(roh.x ?? ''), ohneKodes: roh.k !== false };
  } catch {
    return null;
  }
}

export function verpackeMedikation(m: MedikationZustand): string | null {
  const zeilen = gueltigeZeilen(m);
  if (zeilen.length === 0) return null;
  return JSON.stringify(zeilen.map(({ id: _weg, favorit: _auch, ...rest }) => rest));
}

export function entpackeMedikation(paket: string): MedikationZustand | null {
  try {
    const roh = JSON.parse(paket) as Array<Omit<MedZeile, 'id'>>;
    if (!Array.isArray(roh)) return null;
    return { zeilen: roh.map((z, i) => ({ ...neueZeile(z.art), ...z, id: String(i) })) };
  } catch {
    return null;
  }
}

/** Trennt „freitext@{…}“ in id und Paket (das Paket darf selbst „@“ enthalten). */
export function zerlegeId(id: string): { kopf: string; paket: string } {
  const stelle = id.indexOf('@');
  return stelle < 0 ? { kopf: id, paket: '' } : { kopf: id.slice(0, stelle), paket: id.slice(stelle + 1) };
}

/** Kurzfassung für Verlauf und Tablet-Ablauf. */
export function medikationKurz(m: MedikationZustand): string | null {
  const zeilen = gueltigeZeilen(m);
  if (zeilen.length === 0) return null;
  return ARTEN.map((a) => {
    const n = zeilen.filter((z) => z.art === a.id).length;
    const wort = { neu: 'neu', geaendert: 'geändert', abgesetzt: 'abgesetzt', bleibt: 'unverändert' }[a.id];
    return n > 0 ? `${n} ${wort}` : null;
  })
    .filter(Boolean)
    .join(', ');
}
