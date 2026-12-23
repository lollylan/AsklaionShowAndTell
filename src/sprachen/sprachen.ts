// Sprachen für Patientenbildschirm und Handzettel. Die Steuerung bleibt immer deutsch.
//
// Übersetzt wird über Wörterbücher (src/sprachen/texte/<code>/*.json): deutscher Text →
// Übersetzung. Was im Wörterbuch fehlt, erscheint auf Deutsch. Eine neue Sprache braucht nur
// einen Eintrag hier, eine Flagge in Flagge.tsx und einen Ordner unter texte/.
// Dazu kommen Sprachen, die nur der Dolmetscher kann (DOLMETSCHER_SPRACHEN, weiter unten).
// Texte sammeln und Lücken finden: node werkzeuge/sammle_texte.mjs (siehe README).

export type FlaggenId =
  | 'de'
  | 'gb'
  | 'fr'
  | 'ru'
  | 'ua'
  | 'sy'
  | 'ir'
  | 'tr'
  | 'pl'
  | 'ro'
  | 'cn'
  | 'jp'
  | 'kr'
  | 'in';

export interface Sprache {
  /** BCP-47-Code, landet als lang-Attribut im Dokument. */
  code: string;
  /** Name auf Deutsch, für die Steuerung. */
  name: string;
  /** Name in der Sprache selbst, damit Patienten ihre Sprache wiedererkennen. */
  eigen: string;
  richtung: 'ltr' | 'rtl';
  /** Fehlt bei den Sprachen, die es nur im Dolmetscher gibt: Dort steht das Kürzel. */
  flagge?: FlaggenId;
  /** Nur im Dolmetscher: Bildschirm und Handzettel bleiben deutsch. */
  nurDolmetscher?: true;
  /** Spracherkennung und Übersetzung sind hier deutlich unsicherer. */
  eingeschraenkt?: true;
}

export const SPRACHEN: Sprache[] = [
  { code: 'de', name: 'Deutsch', eigen: 'Deutsch', richtung: 'ltr', flagge: 'de' },
  { code: 'en', name: 'Englisch', eigen: 'English', richtung: 'ltr', flagge: 'gb' },
  { code: 'fr', name: 'Französisch', eigen: 'Français', richtung: 'ltr', flagge: 'fr' },
  { code: 'tr', name: 'Türkisch', eigen: 'Türkçe', richtung: 'ltr', flagge: 'tr' },
  { code: 'ru', name: 'Russisch', eigen: 'Русский', richtung: 'ltr', flagge: 'ru' },
  { code: 'uk', name: 'Ukrainisch', eigen: 'Українська', richtung: 'ltr', flagge: 'ua' },
  { code: 'pl', name: 'Polnisch', eigen: 'Polski', richtung: 'ltr', flagge: 'pl' },
  { code: 'ro', name: 'Rumänisch', eigen: 'Română', richtung: 'ltr', flagge: 'ro' },
  { code: 'ar', name: 'Arabisch', eigen: 'العربية', richtung: 'rtl', flagge: 'sy' },
  { code: 'fa', name: 'Persisch (Farsi)', eigen: 'فارسی', richtung: 'rtl', flagge: 'ir' },
  { code: 'zh', name: 'Chinesisch', eigen: '中文', richtung: 'ltr', flagge: 'cn' },
  { code: 'ja', name: 'Japanisch', eigen: '日本語', richtung: 'ltr', flagge: 'jp' },
  { code: 'ko', name: 'Koreanisch', eigen: '한국어', richtung: 'ltr', flagge: 'kr' },
  { code: 'hi', name: 'Hindi', eigen: 'हिन्दी', richtung: 'ltr', flagge: 'in' },
];

/**
 * Sprachen, die nur der Dolmetscher kann: Für sie gibt es keine Wörterbücher, also bleiben
 * Bildschirm und Handzettel deutsch. Jeder Code muss auch in SPRACHNAMEN (server/sprache.mjs)
 * stehen und von Whisper erkannt werden. `eingeschraenkt`: Whisper und das Übersetzungsmodell
 * haben von dieser Sprache wenig gelernt – das Ergebnis ist nur ein Anhalt.
 */
export const DOLMETSCHER_SPRACHEN: Sprache[] = (
  [
    { code: 'es', name: 'Spanisch', eigen: 'Español' },
    { code: 'it', name: 'Italienisch', eigen: 'Italiano' },
    { code: 'pt', name: 'Portugiesisch', eigen: 'Português' },
    { code: 'el', name: 'Griechisch', eigen: 'Ελληνικά' },
    { code: 'bg', name: 'Bulgarisch', eigen: 'Български' },
    { code: 'hr', name: 'Kroatisch', eigen: 'Hrvatski' },
    { code: 'sr', name: 'Serbisch', eigen: 'Srpski' },
    { code: 'hu', name: 'Ungarisch', eigen: 'Magyar' },
    { code: 'cs', name: 'Tschechisch', eigen: 'Čeština' },
    { code: 'vi', name: 'Vietnamesisch', eigen: 'Tiếng Việt' },
    { code: 'sq', name: 'Albanisch', eigen: 'Shqip', eingeschraenkt: true },
    { code: 'ur', name: 'Urdu', eigen: 'اردو', richtung: 'rtl', eingeschraenkt: true },
    { code: 'ta', name: 'Tamil', eigen: 'தமிழ்', eingeschraenkt: true },
    { code: 'so', name: 'Somali', eigen: 'Soomaali', eingeschraenkt: true },
    { code: 'ps', name: 'Paschtu', eigen: 'پښتو', richtung: 'rtl', eingeschraenkt: true },
  ] satisfies (Omit<Sprache, 'richtung' | 'nurDolmetscher'> & { richtung?: 'rtl' })[]
).map((s) => ({ richtung: 'ltr', ...s, nurDolmetscher: true }));

export const DEUTSCH = SPRACHEN[0];

/** Findet auch die Sprachen, die es nur im Dolmetscher gibt. */
export function findeSprache(code: string | null | undefined): Sprache {
  return (
    SPRACHEN.find((s) => s.code === code) ?? DOLMETSCHER_SPRACHEN.find((s) => s.code === code) ?? DEUTSCH
  );
}

/** Die Sprache, in der Bildschirm und Handzettel erscheinen: Ohne Wörterbuch bleibt es Deutsch. */
export function bildschirmSprache(code: string | null | undefined): Sprache {
  const sprache = findeSprache(code);
  return sprache.nurDolmetscher ? DEUTSCH : sprache;
}

/** Schlüssel, unter dem das Arztfenster die Sprache für die Handzettel-Seite ablegt. */
export const sprachSpeicher = (raum: string) => `aufklaerung.sprache.${raum}`;
