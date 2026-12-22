// Aufklärungstexte zu häufigen Krankheiten der Hausarztpraxis in Patientensprache.
// Die Texte sind bewusst vereinfacht und ersetzen nicht das Gespräch – bitte vor
// dem Einsatz gegenlesen und nach eigenem Stil anpassen (Übersicht: /korrektur).

import { GEBIETE, textseitenVon, type Blattseite, type Krankheit } from './daten/typen';
import type { Bildgebung } from '../../buehne/Aufnahmen';
import bildgebungRoh from './bildgebung.json';
import { HERZ } from './daten/herz';
import { STOFFWECHSEL } from './daten/stoffwechsel';
import { LUNGE } from './daten/lunge';
import { BEWEGUNG } from './daten/bewegung';
import { BAUCH } from './daten/bauch';
import { KOPF } from './daten/kopf';
import { BESCHWERDEN } from './daten/beschwerden';
import { BESCHWERDEN_WEITERE } from './daten/beschwerden-weitere';
import { INFEKTE } from './daten/infekte';
import { UNTERSUCHUNGEN } from './daten/untersuchungen';
import { SPIEGELUNGEN } from './daten/spiegelungen';
import { VERFUEGUNGEN } from './daten/verfuegungen';
import { HAUT } from './daten/haut';
import { AFTER } from './daten/after';
import { LABOR } from './daten/labor';
import { VERLETZUNGEN } from './daten/verletzungen';
import { ARBEIT } from './daten/arbeit';
import { KUR } from './daten/kur';
import { MAGEN_BAUCHWAND } from './daten/magen-bauchwand';
import { HAUT_ENTZUENDLICH } from './daten/haut-entzuendlich';
import { HAUT_WEITERE } from './daten/haut-weitere';
import { INFEKTE_WEITERE } from './daten/infekte-weitere';
import { KREISLAUF } from './daten/kreislauf';
import { RHEUMA } from './daten/rheuma';
import { SEELE_ALTER } from './daten/seele-alter';
import { STOFFWECHSEL_WEITERE } from './daten/stoffwechsel-weitere';
import { VERSORGUNG } from './daten/versorgung';
import { LID_HAUT } from './daten/lid-haut';
import { KRAETZE } from './daten/kraetze';
import { GESCHLECHTSKRANKHEITEN } from './daten/geschlechtskrankheiten';
import { AUTISMUS } from './daten/autismus';
import { BALANITIS } from './daten/balanitis';
import { ZYSTEN } from './daten/zysten';
import { DARM_WEITERE } from './daten/darm-weitere';
import { HAUT_INFEKTE } from './daten/haut-infekte';
import { INFEKTE_HNO } from './daten/infekte-hno';
import { HNO_NERVEN } from './daten/hno-nerven';
import { NERVEN } from './daten/nerven';
import { HAND_HERZ } from './daten/hand-herz';
import { SEELE_WEITERE } from './daten/seele-weitere';
import { DARM_CHRONISCH } from './daten/darm-chronisch';
import { STOFFWECHSEL_BLUT } from './daten/stoffwechsel-blut';
import { GEFAESSE_WEITERE } from './daten/gefaesse-weitere';
import { AUGEN } from './daten/augen';
import { HAUT_MUND } from './daten/haut-mund';
import { HAUT_FLECKEN } from './daten/haut-flecken';
import { KINDER_MANN_FRAU } from './daten/kinder-mann-frau';
import { SEELE_SPRUNGGELENK } from './daten/seele-sprunggelenk';
import { BAUCH_AKUT } from './daten/bauch-akut';
import { ABKLAERUNG_ALLGEMEIN } from './daten/abklaerung-allgemein';
import { ABKLAERUNG_BLUT } from './daten/abklaerung-blut';
import { HERZ_WEITERE } from './daten/herz-weitere';
import { SEELE_KOERPER_SUCHT } from './daten/seele-koerper-sucht';
import { SEELE_SCHWER } from './daten/seele-schwer';
import { SOZIAL_GELD } from './daten/sozial-geld';
import { VERSORGUNG_WEITERE } from './daten/versorgung-weitere';
import { HAUT_KNOTEN } from './daten/haut-knoten';
import { HAUT_AUSSCHLAG } from './daten/haut-ausschlag';
import { HAUT_ALTER_WUNDEN } from './daten/haut-alter-wunden';
import { HAUT_SONNE_STICHE } from './daten/haut-sonne-stiche';
import { INFEKTE_ATEMWEGE } from './daten/infekte-atemwege';
import { INFEKTE_DARM_KEIME } from './daten/infekte-darm-keime';
import { INFEKTE_SCHWER } from './daten/infekte-schwer';
import { LUNGE_WEITERE } from './daten/lunge-weitere';
import { NERVEN_WEITERE } from './daten/nerven-weitere';
import { SCHLAF_KIEFER } from './daten/schlaf-kiefer';
import { GELENKE_WEITERE } from './daten/gelenke-weitere';
import { RUECKEN_MUSKELN } from './daten/ruecken-muskeln';
import { AFTER_LEBER } from './daten/after-leber';
import { MANN } from './daten/mann';
import { FRAU } from './daten/frau';
import { ALTER_WEITERE } from './daten/alter-weitere';
import { UNTERSUCHUNGEN_HERZ_BILD } from './daten/untersuchungen-herz-bild';
import { UNTERSUCHUNGEN_WEITERE } from './daten/untersuchungen-weitere';
import { REISE } from './daten/reise';

export { GEBIETE, SEITEN } from './daten/typen';
export type { Blattseite, GebietId, Krankheit, SeiteId } from './daten/typen';

const gruppen: Krankheit[][] = [
  HERZ,
  KREISLAUF,
  STOFFWECHSEL,
  STOFFWECHSEL_WEITERE,
  LUNGE,
  INFEKTE,
  INFEKTE_WEITERE,
  GESCHLECHTSKRANKHEITEN,
  BEWEGUNG,
  RHEUMA,
  BAUCH,
  MAGEN_BAUCHWAND,
  AFTER,
  KOPF,
  AUTISMUS,
  SEELE_ALTER,
  VERLETZUNGEN,
  HAUT,
  HAUT_ENTZUENDLICH,
  HAUT_WEITERE,
  LID_HAUT,
  KRAETZE,
  BALANITIS,
  BESCHWERDEN,
  BESCHWERDEN_WEITERE,
  ZYSTEN,
  DARM_WEITERE,
  HAUT_INFEKTE,
  INFEKTE_HNO,
  HNO_NERVEN,
  NERVEN,
  HAND_HERZ,
  SEELE_WEITERE,
  DARM_CHRONISCH,
  STOFFWECHSEL_BLUT,
  GEFAESSE_WEITERE,
  AUGEN,
  HAUT_MUND,
  HAUT_FLECKEN,
  KINDER_MANN_FRAU,
  SEELE_SPRUNGGELENK,
  ARBEIT,
  KUR,
  UNTERSUCHUNGEN,
  SPIEGELUNGEN,
  LABOR,
  VERFUEGUNGEN,
  VERSORGUNG,
  BAUCH_AKUT,
  ABKLAERUNG_ALLGEMEIN,
  ABKLAERUNG_BLUT,
  HERZ_WEITERE,
  SEELE_KOERPER_SUCHT,
  SEELE_SCHWER,
  SOZIAL_GELD,
  VERSORGUNG_WEITERE,
  HAUT_KNOTEN,
  HAUT_AUSSCHLAG,
  HAUT_ALTER_WUNDEN,
  HAUT_SONNE_STICHE,
  INFEKTE_ATEMWEGE,
  INFEKTE_DARM_KEIME,
  INFEKTE_SCHWER,
  LUNGE_WEITERE,
  NERVEN_WEITERE,
  SCHLAF_KIEFER,
  GELENKE_WEITERE,
  RUECKEN_MUSKELN,
  AFTER_LEBER,
  MANN,
  FRAU,
  ALTER_WEITERE,
  UNTERSUCHUNGEN_HERZ_BILD,
  UNTERSUCHUNGEN_WEITERE,
  REISE,
];

const rang = new Map(GEBIETE.map((g, i) => [g.id, i]));

/** Alle Krankheiten, nach Gebiet und darin in der Reihenfolge der Dateien. */
export const KRANKHEITEN: Krankheit[] = gruppen
  .flat()
  .sort((a, b) => (rang.get(a.gebiet) ?? 0) - (rang.get(b.gebiet) ?? 0));

const nachId = new Map(KRANKHEITEN.map((k) => [k.id, k]));

export function findeKrankheit(id: string | null): Krankheit | undefined {
  return id ? nachId.get(id) : undefined;
}

const glatt = (s: string) =>
  s
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss');

/** Suche über Name, Zweitname und Suchwörter; Umlaute und Großschreibung egal. */
export function sucheKrankheiten(frage: string): Krankheit[] {
  const teile = glatt(frage).split(/\s+/).filter(Boolean);
  if (teile.length === 0) return KRANKHEITEN;
  return KRANKHEITEN.filter((k) => {
    const heu = glatt(`${k.name} ${k.zusatz ?? ''} ${k.suche ?? ''}`);
    return teile.every((t) => heu.includes(t));
  });
}

/**
 * Überschrift des hervorgehobenen Hinweises auf der letzten Seite: bei Krankheiten und
 * Beschwerden sind es Warnzeichen, bei Untersuchungen und Vorsorgedokumenten ein Merksatz.
 */
export function hinweisTitel(krankheit: Krankheit): string {
  return krankheit.gebiet === 'untersuchungen' ||
    krankheit.gebiet === 'verfuegungen' ||
    krankheit.gebiet === 'arbeit' ||
    krankheit.gebiet === 'kur' ||
    krankheit.gebiet === 'versorgung'
    ? 'Wichtig.'
    : 'Warnzeichen.';
}

// Echte Bilder (Ultraschall, Röntgen, Fotos …) von Wikimedia Commons, geladen mit
// werkzeuge/lade_bildgebung.py --modul aufklaerungen; Bilder unter public/bilder/aufklaerungen/.
// `nach`: id der Seite, hinter der die Bildseite steht (Standard: hinter der ersten).
// Eine Krankheit kann mehrere Bildseiten haben: weitere Einträge heißen `<id>--<name>` und
// bringen eigene `titel` und `kurz` mit (z. B. wunden--verbrennung hinter „Verbrennung“).
type Bildeintrag = Bildgebung & { nach?: string; titel?: string; kurz?: string };
const BILDGEBUNG = bildgebungRoh as unknown as Record<string, Bildeintrag>;

/** Bildeintrag zu einem Schlüssel (id der Krankheit oder `<id>--<name>`). */
export function bildgebungVon(schluessel: string): Bildeintrag | undefined {
  return BILDGEBUNG[schluessel];
}

/** Alle Bildeinträge einer Krankheit: zuerst der unter ihrer id, dann `<id>--…`. */
export function bildgebungenVon(id: string): [string, Bildeintrag][] {
  return Object.entries(BILDGEBUNG).filter(([k]) => k === id || k.startsWith(`${id}--`));
}

/**
 * Die Seiten einer Krankheit in der Reihenfolge, in der geblättert wird. Gibt es echte Bilder,
 * folgt auf die erste Seite (oder die Seite `nach`) „So sieht es im Bild aus“.
 */
export function seitenVon(krankheit: Krankheit): Blattseite[] {
  let seiten = textseitenVon(krankheit);
  for (const [schluessel, gebung] of bildgebungenVon(krankheit.id)) {
    const bildseite: Blattseite = {
      id: schluessel === krankheit.id ? 'im-bild' : `im-bild-${schluessel.split('--')[1]}`,
      titel: gebung.titel ?? 'So sieht es im Bild aus',
      kurz: gebung.kurz ?? 'Im Bild',
      saetze: gebung.saetze,
      art: 'bild',
      gebung: schluessel,
    };
    const stelle = Math.max(seiten.findIndex((s) => s.id === gebung.nach), 0) + 1;
    seiten = [...seiten.slice(0, stelle), bildseite, ...seiten.slice(stelle)];
  }
  return seiten;
}
