// Transkriptionsassistent: schreibt das Gespräch zwischen Arzt und Patient mit und macht am
// Ende daraus die Dokumentation für das Praxisprogramm (hervorgegangen aus Asklaion).
//
// Das Arztfenster schickt den Ton seines Mikrofons über die Sync-Verbindung seines Raums –
// dieselbe Leitung wie beim Dolmetscher (server/sprache.mjs). Hier wird der Ton in Abschnitte
// von rund 20 Sekunden geschnitten (an einer Sprechpause), jeder Abschnitt geht an die
// Spracherkennung. „Beenden“ schickt das ganze Transkript mit dem gewählten Ausgabeformat
// (Prompt) an das Sprachmodell; die Antwort läuft Wort für Wort ins Arztfenster.
//
// Geteilte Arbeit: Whisper ist dasselbe wie beim Dolmetscher. Läuft der Dolmetscher mit, wird
// gar nicht doppelt erkannt – dann übernimmt die Mitschrift dessen Äußerungen (die deutsche
// Seite, mit ARZT/PATIENT davor).
//
// Datenschutz: Ton und Text liegen nur im Arbeitsspeicher und gehen nur an Steuerfenster des
// Raums, nie an den Patientenbildschirm. „Neue Sitzung“ und „Verwerfen“ löschen alles, ein
// verlassener Raum verliert es mit dem Aufräumen des Relays. Auf der Platte liegen nur die
// Ausgabeformate (transkription-formate.json), die Normalbefunde (transkription-normbefunde.json)
// und das in den Einstellungen gewählte Sprachmodell (transkription-modell.json).
//
// ICD-10 (nur Praxisfassung): Liegt server/privat/icd.mjs mit seinem Katalog vor, wird der
// Abschnitt LD nach dem Schreiben gegen die ICD-10-GM geprüft und enthält danach je Zeile nur
// einen Kode, den es gibt, mit Diagnosesicherheit („J06.9G“). Ohne den Ordner – im öffentlichen
// Quelltext – bleibt LD, wie das Modell es schreibt.

import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ERFUNDEN, alsWav, hole, verbinde } from './sprache.mjs';

const icdDatei = new URL('./privat/icd.mjs', import.meta.url);
/** @type {typeof import('./privat/icd.mjs') | null} */
const icd = existsSync(fileURLToPath(icdDatei)) ? await import(icdDatei.href) : null;

const ABTASTRATE = 16000;
const RAHMEN = 480; // 30 ms
const RAHMEN_JE_S = ABTASTRATE / RAHMEN;
/** So lange muss es still sein, damit dort geschnitten wird (300 ms). */
const PAUSE_RAHMEN = 10;
/** Abschnitte mit weniger Sprache werden verworfen (Tür, Husten). */
const MINDEST_SPRACH_RAHMEN = 8;
const MINDEST_PEGEL = 0.006;
/** Reine Stille wird nicht gesammelt; so viel bleibt als Vorlauf vor dem nächsten Wort. */
const VORLAUF_RAHMEN = 10;
const STILLE_HOECHSTENS = 60;

const HOECHSTENS_FORMATE = 20;
const HOECHSTENS_NORMBEFUNDE = 24;
const HOECHSTENS_NOTIZ = 6000;

const ROLLEN_HINWEIS =
  'Hinweise zum Transkript:\n' +
  '- Es stammt aus einer automatischen Spracherkennung. Meist fehlen Sprecherangaben; ' +
  'erschließe die Rollen dann aus dem Inhalt (wer untersucht, fragt und verordnet, ist der Arzt). ' +
  'Stehen ARZT und PATIENT davor, gelten diese. Angehörige oder Begleitpersonen als solche kennzeichnen.\n' +
  '- Die Erkennung kann Wörter verwechseln; korrigiere offensichtliche Fehler nach bestem Wissen, ' +
  'besonders bei Medikamentennamen.\n' +
  '- Ein vorangestellter Abschnitt „Kontext und Notizen“ stammt direkt vom Arzt, ist verlässlich ' +
  'und hat Vorrang vor dem Transkript. Stehen dort Untersuchungsbefunde (etwa „Pulmo: frei, …“), ' +
  'hat der Arzt sie erhoben; sie gehören vollständig in den Befund.\n\n';

const SCHLUSS =
  'Weitere Anforderungen:\n' +
  'Sprache: immer Deutsch, geschlechtsneutral formuliert, z. B. "Pat." statt "Patient/Patientin".\n' +
  'Inhalt: prägnant, aber vollständig. Nichts erfinden – nur, was im Transkript oder im Kontext steht. ' +
  'Fehlendes oder Unklares ausdrücklich mit "[unklar]" oder "[nicht erwähnt]" kennzeichnen.\n' +
  'Form: reiner Text ohne Markdown, ohne Einleitung und ohne Schlusssatz.';

/** Mitgelieferte Formate; die Praxis ändert und ergänzt sie im Arztfenster. */
export const VORGABE_FORMATE = [
  {
    id: 'an-be-ld-th',
    name: 'AN / BE / LD / TH (z. B. PegaMed)',
    prompt:
      'Du bist eine Assistenz für medizinische Dokumentation in einer Hausarztpraxis. Du bekommst ' +
      'das Transkript eines Arzt-Patienten-Gesprächs und gibst es als strukturierte Dokumentation wieder.\n\n' +
      ROLLEN_HINWEIS +
      'Die Dokumentation hat genau dieses Format:\n\n' +
      'AN\n' +
      '[Anamnese: Schilderungen zu Symptomen, Beschwerden und Vorgeschichte in einer Zeile; mehrere ' +
      'Punkte durch Semikolon getrennt. Falls nötig, Absätze für thematisch verschiedene Inhalte.]\n\n' +
      'BE\n' +
      '[Befund: Ergebnisse der körperlichen Untersuchung, Messwerte und andere erhobene Befunde in ' +
      'einer Zeile; mehrere Punkte durch Semikolon getrennt.]\n\n' +
      'LD\n' +
      '[Diagnosen und im Gespräch genannte Verdachtsdiagnosen. Bist du dir beim ICD-10-Code sicher, ' +
      'nur den Code mit Endung A, Z, G oder V (z. B. "J06.9G"), je Code eine Zeile. Bist du unsicher, ' +
      'die Diagnose im Klartext mit dem Vermerk [ICD?], z. B. "Hypertonie [ICD?]". Keine ICD-10-Codes ' +
      'in AN, BE oder TH.]\n\n' +
      'TH\n' +
      '[Therapie und Empfehlungen: besprochene Maßnahmen, Medikamente (mit Dosis, falls genannt), ' +
      'Kontrollen und Empfehlungen in einer Zeile; mehrere Punkte durch Semikolon getrennt.]\n\n' +
      'Nach den Überschriften AN, BE, LD und TH folgt kein Doppelpunkt; der Text beginnt in der ' +
      'nächsten Zeile.\n\n' +
      SCHLUSS,
  },
  {
    id: 'soap',
    name: 'SOAP',
    prompt:
      'Du bist eine Assistenz für medizinische Dokumentation in einer Hausarztpraxis. Du bekommst ' +
      'das Transkript eines Arzt-Patienten-Gesprächs und gibst es als SOAP-Notiz wieder.\n\n' +
      ROLLEN_HINWEIS +
      'Die Dokumentation hat genau dieses Format, jeder Abschnitt als kurze Stichpunkte:\n\n' +
      'S (Subjektiv)\n[Beschwerden, Verlauf und Vorgeschichte aus Sicht der Person]\n\n' +
      'O (Objektiv)\n[Untersuchungsbefunde und Messwerte]\n\n' +
      'A (Beurteilung)\n[Diagnosen und Verdachtsdiagnosen im Klartext, mit kurzer Begründung]\n\n' +
      'P (Plan)\n[Therapie, Medikamente mit Dosis, Kontrollen, Überweisungen, Empfehlungen]\n\n' +
      SCHLUSS,
  },
  {
    id: 'fliesstext',
    name: 'Kurzer Fließtext',
    prompt:
      'Du bist eine Assistenz für medizinische Dokumentation in einer Hausarztpraxis. Du bekommst ' +
      'das Transkript eines Arzt-Patienten-Gesprächs und fasst es als Karteieintrag zusammen.\n\n' +
      ROLLEN_HINWEIS +
      'Schreibe einen einzigen Absatz von höchstens acht Sätzen im Telegrammstil der Praxis: erst ' +
      'Anlass und Beschwerden, dann Befund, dann Beurteilung, dann Vorgehen. Keine Überschriften.\n\n' +
      SCHLUSS,
  },
];

/**
 * Mitgelieferte Normalbefunde (aus Asklaion); die Praxis ändert und ergänzt sie im Arztfenster.
 * `bild` nennt eine Zeichnung aus src/transkription/Normbefunde.tsx.
 */
export const VORGABE_NORMBEFUNDE = [
  { id: 'herz', name: 'Herz', bild: 'herz', text: 'Cor: Herztöne rein und rhythmisch, keine pathologischen Herzgeräusche.' },
  { id: 'lunge', name: 'Lunge', bild: 'lunge', text: 'Pulmo: frei, vesikuläres Atemgeräusch beidseits, keine pathologischen Rasselgeräusche.' },
  { id: 'abdomen', name: 'Abdomen', bild: 'abdomen', text: 'Abdomen: weich, kein Druckschmerz, keine Abwehrspannung, keine Resistenzen.' },
  { id: 'rachen', name: 'Rachen', bild: 'rachen', text: 'Rachen: reizlos, Schleimhäute feucht und rosig, Tonsillen unauffällig.' },
  { id: 'ohren', name: 'Ohren', bild: 'ohr', text: 'Ohren: Gehörgänge frei, Trommelfelle beidseits intakt und reizlos, Lichtreflex erhalten.' },
  { id: 'wirbelsaeule', name: 'Wirbelsäule', bild: 'wirbelsaeule', text: 'Wirbelsäule: im Lot, kein Klopf- oder Druckschmerz.' },
  { id: 'niere', name: 'Nieren', bild: 'niere', text: 'Nierenlager: beidseits nicht klopfschmerzhaft.' },
  { id: 'lymphknoten', name: 'Lymphknoten', bild: 'lymphknoten', text: 'Lymphknoten: zervikal und axillär nicht vergrößert tastbar.' },
  { id: 'beine', name: 'Beine', bild: 'bein', text: 'Beine: keine Ödeme, periphere Pulse beidseits tastbar.' },
  { id: 'neuro', name: 'Neurologie', bild: 'gehirn', text: 'Neuro: orientierend unauffällig, Pupillen isokor, Stand und Gang sicher.' },
  { id: 'haut', name: 'Haut', bild: 'haut', text: 'Haut: warm, rosig, Turgor normal.' },
  { id: 'schilddruese', name: 'Schilddrüse', bild: 'schilddruese', text: 'Schilddrüse: nicht vergrößert, schluckverschieblich, keine Knoten tastbar.' },
  { id: 'psyche', name: 'Psyche und Allgemeinzustand', bild: 'gesicht', text: 'Psyche/AZ: wach, zu allen Qualitäten orientiert, Allgemeinzustand gut.' },
];

const alsId = (roh) =>
  String(roh ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

/** Prüft Formate aus Datei oder Browser; liefert null, wenn nichts Brauchbares dabei ist. */
function pruefeFormate(roh) {
  if (!Array.isArray(roh)) return null;
  const formate = [];
  const vergeben = new Set();
  for (const eintrag of roh.slice(0, HOECHSTENS_FORMATE)) {
    const name = String(eintrag?.name ?? '').trim().slice(0, 60);
    const prompt = String(eintrag?.prompt ?? '').trim().slice(0, 20000);
    if (!name || !prompt) continue;
    let id = alsId(eintrag.id) || alsId(name) || 'format';
    for (let n = 2; vergeben.has(id); n++) id = `${id.replace(/-\d+$/, '')}-${n}`;
    vergeben.add(id);
    formate.push({ id, name, prompt });
  }
  return formate.length ? formate : null;
}

/** Prüft Normalbefunde aus Datei oder Browser; eine leere Liste ist erlaubt (dann ohne Leiste). */
function pruefeNormbefunde(roh) {
  if (!Array.isArray(roh)) return null;
  const befunde = [];
  const vergeben = new Set();
  for (const eintrag of roh.slice(0, HOECHSTENS_NORMBEFUNDE)) {
    const name = String(eintrag?.name ?? '').trim().slice(0, 40);
    // Eine Zeile je Befund: Daran erkennt das Arztfenster, ob er in den Notizen steht.
    const text = String(eintrag?.text ?? '').replace(/\s+/g, ' ').trim().slice(0, 400);
    if (!name || !text) continue;
    let id = alsId(eintrag.id) || alsId(name) || 'befund';
    for (let n = 2; vergeben.has(id); n++) id = `${id.replace(/-\d+$/, '')}-${n}`;
    vergeben.add(id);
    befunde.push({ id, name, bild: alsId(eintrag.bild), text });
  }
  return befunde;
}

/**
 * Whisper hängt an echte Sätze gern einen erfundenen Abspann; nur der fliegt raus. Und es
 * bleibt manchmal hängen („1-0-0-0-0-0 …“): Was fünfmal und öfter direkt hintereinander
 * steht, bleibt einmal stehen.
 */
function bereinige(text) {
  return text
    .replace(/(.{1,40}?)\1{4,}/g, '$1')
    .split(/(?<=[.!?…])\s+/)
    .filter((satz) => !ERFUNDEN.some((muster) => muster.test(satz)))
    .join(' ')
    .trim();
}

/**
 * Was der Arzt notiert hat (Medikationsplan …), hilft Whisper bei genau diesen Wörtern. Nur
 * die Namen gehen mit: Zahlen und Dosierschemata („1-0-0“) verleiten Whisper zum Nachplappern.
 */
function begriffeAus(notiz) {
  const begriffe = new Set(notiz.match(/\p{Lu}[\p{L}-]{3,}/gu) ?? []);
  return [...begriffe].slice(0, 40).join(', ');
}

/** Ein Modellname aus Datei oder Browser („gemma4:12b“, „hf.co/…/x:Q4_K_M“), sonst null. */
function pruefeModellname(roh) {
  const name = String(roh ?? '').trim();
  return name && name.length <= 200 && /^[\w.:/@+-]+$/.test(name) ? name : null;
}

/** Aus der Antwort des Modells wird reiner Text, wie ihn ein Karteifeld annimmt. */
function saeubere(roh) {
  let text = roh.replace(/<think>[\s\S]*?<\/think>/g, '');
  if (text.includes('<think>')) return ''; // denkt noch
  text = text
    .replace(/\*\*|__|`/g, '')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^(\s*)\*\s+/gm, '$1- ');
  return text.trim();
}

/**
 * @param {typeof import('./einstellungen.mjs').VORGABEN.transkription} einstellungen
 * @param {{ url: string, modell: string, schluessel: string }} erkennungVorgabe  die des Dolmetschers
 * @param {(raum: string | null, nachricht: object) => void} sende  an die Steuerfenster eines
 *   Raums, mit null an die aller Räume
 */
export function erzeugeTranskription(einstellungen, erkennungVorgabe, sende) {
  const erkennung = einstellungen.erkennung ?? erkennungVorgabe;
  /** Kopie: Das Modell lässt sich im Arztfenster umstellen, der Rest bleibt aus einstellungen.json. */
  const modell = { ...einstellungen.zusammenfassung };
  const vorgabeModell = modell.modell;
  const modellDatei = fileURLToPath(new URL('../transkription-modell.json', import.meta.url));
  if (existsSync(modellDatei)) {
    try {
      const gewaehlt = pruefeModellname(JSON.parse(readFileSync(modellDatei, 'utf8')).modell);
      if (gewaehlt) modell.modell = gewaehlt;
    } catch (fehler) {
      console.error(`Modellwahl in ${modellDatei} ist nicht lesbar, es gilt ${vorgabeModell}: ${fehler.message}`);
    }
  }
  const sollRahmen = Math.round(Math.max(5, einstellungen.abschnittS) * RAHMEN_JE_S);
  const hoechstRahmen = Math.max(
    sollRahmen + PAUSE_RAHMEN,
    Math.round(einstellungen.abschnittHoechstS * RAHMEN_JE_S),
  );
  const formatDatei =
    einstellungen.formate || fileURLToPath(new URL('../transkription-formate.json', import.meta.url));

  let formate = VORGABE_FORMATE;
  if (existsSync(formatDatei)) {
    try {
      formate = pruefeFormate(JSON.parse(readFileSync(formatDatei, 'utf8')).formate) ?? VORGABE_FORMATE;
    } catch (fehler) {
      console.error(`Ausgabeformate in ${formatDatei} sind nicht lesbar, es gelten die mitgelieferten: ${fehler.message}`);
    }
  }

  const befundDatei =
    einstellungen.normbefunde ||
    fileURLToPath(new URL('../transkription-normbefunde.json', import.meta.url));
  let normbefunde = VORGABE_NORMBEFUNDE;
  if (existsSync(befundDatei)) {
    try {
      normbefunde =
        pruefeNormbefunde(JSON.parse(readFileSync(befundDatei, 'utf8')).normbefunde) ?? VORGABE_NORMBEFUNDE;
    } catch (fehler) {
      console.error(`Normalbefunde in ${befundDatei} sind nicht lesbar, es gelten die mitgelieferten: ${fehler.message}`);
    }
  }

  const katalog = icd?.ladeKatalog() ?? null;
  if (katalog) console.log(`Transkription: LD wird gegen ${katalog.name} geprüft (${katalog.anzahl} Kodes).`);

  /** @type {Map<string, any>} */
  const raeume = new Map();
  let dolmetscherHoert = () => false;

  const leererTon = () => ({ rahmen: [], rest: new Int16Array(0), sprachRahmen: 0, still: 0 });

  const holeRaum = (name) => {
    let raum = raeume.get(name);
    if (!raum) {
      raum = {
        /** aus | laeuft | pause | schreibt | fertig */
        lage: 'aus',
        mikro: null,
        /** { id, text, zeile? } – text null, solange noch erkannt wird */
        teile: [],
        naechste: 1,
        sekunden: 0,
        ergebnis: '',
        /** Die Antwort des Modells vor der ICD-Prüfung; Grundlage für Änderungswünsche. */
        roh: '',
        /** Ergebnis der ICD-Prüfung von LD: { katalog, kodes, offen } oder null. */
        ld: null,
        format: null,
        notiz: '',
        fehler: null,
        erkennen: Promise.resolve(),
        /** Steigt mit jedem Zurücksetzen; was aus einem älteren Lauf zurückkommt, verfällt. */
        lauf: 0,
        abbruch: null,
        rauschen: 0.002,
        ...leererTon(),
      };
      raeume.set(name, raum);
    }
    return raum;
  };

  const kopf = (schluessel) => (schluessel ? { Authorization: `Bearer ${schluessel}` } : {});
  const textVon = (raum) =>
    raum.teile
      .filter((t) => t.text)
      .map((t) => t.text)
      .join('\n');
  const formatVon = (id) => formate.find((f) => f.id === id) ?? formate[0];

  const stand = (raum) => ({
    t: 'transkript-stand',
    lage: raum.lage,
    hoert: raum.mikro !== null,
    text: textVon(raum),
    offen: raum.teile.filter((t) => !t.text).length,
    sekunden: Math.round(raum.sekunden),
    ergebnis: raum.ergebnis,
    ld: raum.ld,
    format: raum.format,
    notiz: raum.notiz,
    fehler: raum.fehler,
  });
  const sendeStand = (name, raum) => sende(name, stand(raum));
  const formatNachricht = () => ({
    t: 'transkript-formate',
    formate,
    dienste: {
      erkennung: erkennung.url,
      zusammenfassung: modell.url,
      modell: modell.modell,
      /** Das Modell aus einstellungen.json – gilt wieder, wenn die Wahl zurückgesetzt wird. */
      vorgabe: vorgabeModell,
    },
  });

  /**
   * Die Modelle, die der Sprachmodell-Server anbietet: bei Ollama die installierten (/api/tags,
   * mit Größe), sonst die Liste der OpenAI-Schnittstelle (/v1/models). null = nicht erreichbar.
   */
  async function holeModelle() {
    const adresse = new URL(modell.url);
    const versuche = [
      async () => {
        const antwort = await fetch(new URL('/api/tags', adresse), { signal: AbortSignal.timeout(4000) });
        if (!antwort.ok) throw new Error(`HTTP ${antwort.status}`);
        const daten = await antwort.json();
        return (daten.models ?? []).map((m) => ({
          name: String(m.name ?? m.model ?? ''),
          groesse: String(m.details?.parameter_size ?? ''),
        }));
      },
      async () => {
        const basis = adresse.pathname.includes('/v1/') ? adresse.pathname.split('/v1/')[0] + '/v1/models' : '/v1/models';
        const antwort = await fetch(new URL(basis, adresse), {
          headers: kopf(modell.schluessel),
          signal: AbortSignal.timeout(4000),
        });
        if (!antwort.ok) throw new Error(`HTTP ${antwort.status}`);
        const daten = await antwort.json();
        return (daten.data ?? []).map((m) => ({ name: String(m.id ?? ''), groesse: '' }));
      },
    ];
    for (const versuch of versuche) {
      try {
        const liste = (await versuch()).filter((m) => pruefeModellname(m.name));
        return liste.sort((a, b) => a.name.localeCompare(b.name));
      } catch {
        // nächste Schnittstelle versuchen
      }
    }
    return null;
  }
  const befundNachricht = () => ({ t: 'transkript-normbefunde', normbefunde });

  const meldeFehler = (name, raum, text) => {
    raum.fehler = text;
    sendeStand(name, raum);
  };

  async function erkenne(pcm, hinweis) {
    const formular = new FormData();
    formular.append('file', new Blob([alsWav(pcm)], { type: 'audio/wav' }), 'ton.wav');
    formular.append('model', erkennung.modell);
    formular.append('response_format', 'verbose_json');
    formular.append('temperature', '0');
    formular.append('language', 'de');
    if (hinweis) formular.append('prompt', hinweis);
    const ergebnis = await hole(
      erkennung.url,
      { method: 'POST', headers: kopf(erkennung.schluessel), body: formular },
      120000,
    );
    return String(ergebnis.text ?? '').trim();
  }

  /** Schneidet ab, was sich angesammelt hat, und stellt es in die Warteschlange der Erkennung. */
  function schneide(name, raum) {
    const { rahmen, sprachRahmen } = raum;
    Object.assign(raum, leererTon());
    if (sprachRahmen < MINDEST_SPRACH_RAHMEN) return;

    const teil = { id: raum.naechste++, text: null };
    raum.teile.push(teil);
    const pcm = verbinde(rahmen);
    const lauf = raum.lauf;
    const hinweis = [einstellungen.hinweis, begriffeAus(raum.notiz)].filter(Boolean).join(' ');
    sendeStand(name, raum);

    raum.erkennen = raum.erkennen.then(async () => {
      if (raum.lauf !== lauf) return;
      let text = '';
      try {
        text = bereinige(await erkenne(pcm, hinweis));
        if (raum.lauf !== lauf) return;
        raum.fehler = null;
      } catch (fehler) {
        if (raum.lauf !== lauf) return;
        raum.fehler = `Die Spracherkennung antwortet nicht (${erkennung.url}). Läuft sie? Start: uv run sprachdienst/erkennung.py`;
        console.error(`Transkription: Spracherkennung fehlgeschlagen – ${fehler.message}`);
      }
      if (text) teil.text = text;
      else raum.teile = raum.teile.filter((t) => t !== teil);
      sendeStand(name, raum);
    });
  }

  function beiRahmen(name, raum, rahmen) {
    let summe = 0;
    for (let i = 0; i < rahmen.length; i++) summe += rahmen[i] * rahmen[i];
    const pegel = Math.sqrt(summe / rahmen.length) / 32768;
    const schwelle = Math.max(MINDEST_PEGEL, raum.rauschen * 3);

    raum.rahmen.push(rahmen);
    if (pegel >= schwelle) {
      raum.sprachRahmen++;
      raum.still = 0;
    } else {
      raum.still++;
      raum.rauschen = raum.rauschen * 0.98 + pegel * 0.02;
    }
    // Solange niemand spricht, nichts ansammeln.
    if (raum.sprachRahmen === 0 && raum.rahmen.length > STILLE_HOECHSTENS) {
      raum.rahmen = raum.rahmen.slice(-VORLAUF_RAHMEN);
      return;
    }
    const laenge = raum.rahmen.length;
    if ((laenge >= sollRahmen && raum.still >= PAUSE_RAHMEN) || laenge >= hoechstRahmen) {
      schneide(name, raum);
    }
  }

  /** Liest die Antwort des Sprachmodells als Strom; beiText bekommt jeweils alles bisherige. */
  async function frageModell(nachrichten, beiText, signal, mitZusatz = true) {
    const ollama = new URL(modell.url).pathname.endsWith('/api/chat');
    const zusatz = mitZusatz
      ? Object.fromEntries(Object.entries(modell.zusatz ?? {}).filter(([, wert]) => wert !== null))
      : {};
    const anfrage = ollama
      ? {
          model: modell.modell,
          messages: nachrichten,
          stream: true,
          keep_alive: '30m',
          options: { num_ctx: modell.kontext, temperature: modell.temperatur },
          ...zusatz,
        }
      : { model: modell.modell, messages: nachrichten, stream: true, temperature: modell.temperatur, ...zusatz };
    const antwort = await fetch(modell.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...kopf(modell.schluessel) },
      body: JSON.stringify(anfrage),
      signal: AbortSignal.any([signal, AbortSignal.timeout(600000)]),
    });
    if (!antwort.ok) {
      const text = await antwort.text().catch(() => '');
      // Manche Modelle und Server kennen ein Feld aus „zusatz“ nicht (etwa think).
      if (antwort.status === 400 && mitZusatz && Object.keys(zusatz).length) {
        return frageModell(nachrichten, beiText, signal, false);
      }
      throw new Error(`Antwort ${antwort.status} ${text.slice(0, 200)}`);
    }

    const dekoder = new TextDecoder();
    let rest = '';
    let roh = '';
    const beiZeile = (zeile) => {
      let daten = zeile.trim();
      if (!daten) return;
      if (!ollama) {
        if (!daten.startsWith('data:')) return;
        daten = daten.slice(5).trim();
        if (daten === '[DONE]') return;
      }
      const stueck = JSON.parse(daten);
      if (stueck.error) throw new Error(String(stueck.error.message ?? stueck.error));
      const neu = ollama ? stueck.message?.content : stueck.choices?.[0]?.delta?.content;
      if (neu) {
        roh += neu;
        beiText(saeubere(roh));
      }
    };
    for await (const stueck of antwort.body) {
      rest += dekoder.decode(stueck, { stream: true });
      const zeilen = rest.split('\n');
      rest = zeilen.pop() ?? '';
      zeilen.forEach(beiZeile);
    }
    beiZeile(rest);
    return saeubere(roh);
  }

  /**
   * Kurze Rückfrage ohne Strom, etwa „welcher dieser Kodes passt?“. Die Antwort folgt dem
   * JSON-Schema, soweit der Server das kann (Ollama: format, OpenAI: response_format).
   */
  async function frageKurz(nachrichten, schema, signal, mitZusatz = true) {
    const ollama = new URL(modell.url).pathname.endsWith('/api/chat');
    const zusatz = mitZusatz
      ? Object.fromEntries(Object.entries(modell.zusatz ?? {}).filter(([, wert]) => wert !== null))
      : {};
    const anfrage = ollama
      ? {
          model: modell.modell,
          messages: nachrichten,
          stream: false,
          keep_alive: '30m',
          format: schema,
          options: { num_ctx: modell.kontext, temperature: 0 },
          ...zusatz,
        }
      : {
          model: modell.modell,
          messages: nachrichten,
          stream: false,
          temperature: 0,
          ...(mitZusatz
            ? { response_format: { type: 'json_schema', json_schema: { name: 'antwort', schema, strict: true } } }
            : {}),
          ...zusatz,
        };
    const antwort = await fetch(modell.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...kopf(modell.schluessel) },
      body: JSON.stringify(anfrage),
      signal: AbortSignal.any([signal, AbortSignal.timeout(120000)]),
    });
    if (!antwort.ok) {
      const text = await antwort.text().catch(() => '');
      if (antwort.status === 400 && mitZusatz) return frageKurz(nachrichten, schema, signal, false);
      throw new Error(`Antwort ${antwort.status} ${text.slice(0, 200)}`);
    }
    const daten = await antwort.json();
    const roh = String((ollama ? daten.message?.content : daten.choices?.[0]?.message?.content) ?? '');
    return roh.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  }

  /** Aus dem Transkript die Dokumentation machen. Mit `wunsch` wird die vorige überarbeitet. */
  async function schreibe(name, raum, wunsch) {
    const lauf = raum.lauf;
    const transkript = textVon(raum);
    if (!transkript) {
      raum.lage = 'aus';
      meldeFehler(name, raum, 'Es wurde nichts erkannt – das Mikrofon hat keine Sprache aufgenommen.');
      return;
    }
    const format = formatVon(raum.format);
    raum.format = format.id;
    const vorher = { ergebnis: raum.ergebnis, roh: raum.roh, ld: raum.ld };
    const mitLd = katalog && icd.hatLd(format.prompt);
    const nachrichten = [
      { role: 'system', content: format.prompt + (mitLd ? icd.LD_ZUSATZ : '') },
      {
        role: 'user',
        content:
          (raum.notiz ? `Kontext und Notizen vom Arzt (verlässlich):\n${raum.notiz}\n\n` : '') +
          `Transkript des Gesprächs:\n${transkript}`,
      },
    ];
    if (wunsch && vorher.ergebnis) {
      nachrichten.push(
        // Mit dem Klartext der Diagnosen, wie das Modell ihn geschrieben hatte
        { role: 'assistant', content: vorher.roh || vorher.ergebnis },
        { role: 'user', content: `Überarbeite die Dokumentation im selben Format. Änderungswunsch: ${wunsch}` },
      );
    }

    raum.lage = 'schreibt';
    raum.ergebnis = '';
    raum.ld = null;
    raum.fehler = null;
    raum.abbruch = new AbortController();
    sendeStand(name, raum);

    let zuletzt = 0;
    try {
      const text = await frageModell(
        nachrichten,
        (bisher) => {
          if (raum.lauf !== lauf) return;
          raum.ergebnis = bisher;
          if (Date.now() - zuletzt < 120) return;
          zuletzt = Date.now();
          sende(name, { t: 'transkript-ergebnis', text: bisher });
        },
        raum.abbruch.signal,
      );
      if (raum.lauf !== lauf) return;
      raum.roh = text;
      raum.ergebnis = text;
      if (katalog && text) {
        // LD: nur Kodes, die es gibt. Solange bleibt die Lage „schreibt“, damit nichts
        // Ungeprüftes in die Zwischenablage geht.
        const signal = raum.abbruch.signal;
        const geprueft = await icd.pruefeLd(text, katalog, (n, schema) => frageKurz(n, schema, signal));
        if (raum.lauf !== lauf) return;
        raum.ergebnis = geprueft.text;
        raum.ld = geprueft.ld;
      }
      raum.lage = 'fertig';
      if (!text) raum.fehler = `Das Sprachmodell (${modell.modell}) hat nichts geantwortet.`;
    } catch (fehler) {
      if (raum.lauf !== lauf) return;
      Object.assign(raum, vorher);
      raum.lage = 'fertig';
      raum.fehler = `Das Sprachmodell antwortet nicht (${modell.url}, Modell ${modell.modell}). Läuft Ollama? Das Transkript bleibt erhalten.`;
      console.error(`Transkription: Sprachmodell fehlgeschlagen – ${fehler.message}`);
    }
    sendeStand(name, raum);
  }

  const setzeZurueck = (raum, mitNotiz) => {
    raum.lauf++;
    raum.abbruch?.abort();
    raum.abbruch = null;
    raum.lage = 'aus';
    raum.mikro = null;
    raum.teile = [];
    raum.sekunden = 0;
    raum.ergebnis = '';
    raum.roh = '';
    raum.ld = null;
    raum.fehler = null;
    raum.erkennen = Promise.resolve();
    if (mitNotiz) raum.notiz = '';
    Object.assign(raum, leererTon());
  };

  async function pruefeErkennung(name, raum) {
    try {
      await fetch(new URL('/', erkennung.url), { signal: AbortSignal.timeout(4000) });
    } catch {
      meldeFehler(
        name,
        raum,
        `Die Spracherkennung ist nicht erreichbar (${erkennung.url}). Start: uv run sprachdienst/erkennung.py`,
      );
    }
  }

  return {
    /** Der Dolmetscher desselben Servers: Hört er mit, wird hier nicht noch einmal erkannt. */
    verbindeDolmetscher(hoert) {
      dolmetscherHoert = hoert;
    },

    /** Eine Äußerung des Dolmetschers: die deutsche Seite kommt in die Mitschrift. */
    beiDolmetscherZeile(name, zeile, weg) {
      const raum = raeume.get(name);
      if (!raum) return;
      const da = raum.teile.find((t) => t.zeile === zeile.id);
      if (weg) {
        if (!da) return;
        raum.teile = raum.teile.filter((t) => t !== da);
        sendeStand(name, raum);
        return;
      }
      const deutsch = zeile.sprecher === 'arzt' ? zeile.original : zeile.uebersetzung;
      if (!deutsch || (!da && raum.lage !== 'laeuft')) return;
      const text = `${zeile.sprecher === 'arzt' ? 'ARZT' : 'PATIENT'}: ${deutsch}`;
      if (da) da.text = text;
      else raum.teile.push({ id: raum.naechste++, text, zeile: zeile.id });
      sendeStand(name, raum);
    },

    /** Ein Steuerfenster ist dazugekommen: Formate und Stand nur an dieses Fenster. */
    beiHallo(name, ws) {
      ws.send(JSON.stringify(formatNachricht()));
      ws.send(JSON.stringify(befundNachricht()));
      ws.send(JSON.stringify(stand(holeRaum(name))));
    },

    /** @returns {boolean} true, wenn die Nachricht der Transkription galt */
    beiNachricht(name, ws, rolle, nachricht) {
      if (typeof nachricht.t !== 'string' || !nachricht.t.startsWith('transkript-')) return false;
      if (rolle !== 'arzt') return true;
      const raum = holeRaum(name);

      switch (nachricht.t) {
        case 'transkript-start': {
          if (raum.lage === 'schreibt') return true;
          // Nur ein Mikrofon je Raum, sonst stünde alles doppelt da.
          if (raum.mikro && raum.mikro !== ws && raum.mikro.readyState === raum.mikro.OPEN) {
            ws.send(JSON.stringify({ t: 'transkript-besetzt' }));
            return true;
          }
          if (raum.lage === 'aus' || raum.lage === 'fertig') setzeZurueck(raum, false);
          if (typeof nachricht.format === 'string') raum.format = formatVon(nachricht.format).id;
          raum.mikro = ws;
          raum.lage = 'laeuft';
          raum.fehler = null;
          sendeStand(name, raum);
          void pruefeErkennung(name, raum);
          return true;
        }
        case 'transkript-pause':
          if (raum.lage !== 'laeuft') return true;
          schneide(name, raum);
          raum.mikro = null;
          raum.lage = 'pause';
          sendeStand(name, raum);
          return true;
        case 'transkript-ende': {
          if (raum.lage !== 'laeuft' && raum.lage !== 'pause') return true;
          schneide(name, raum);
          raum.mikro = null;
          if (typeof nachricht.format === 'string') raum.format = formatVon(nachricht.format).id;
          raum.lage = 'schreibt';
          sendeStand(name, raum);
          const lauf = raum.lauf;
          void raum.erkennen.then(() => {
            if (raum.lauf === lauf) return schreibe(name, raum, null);
          });
          return true;
        }
        // Noch einmal schreiben: anderes Format oder ein Änderungswunsch („kürzer“).
        case 'transkript-neu': {
          if (raum.lage !== 'fertig') return true;
          if (typeof nachricht.format === 'string') raum.format = formatVon(nachricht.format).id;
          const wunsch = String(nachricht.wunsch ?? '').trim().slice(0, 500);
          void schreibe(name, raum, wunsch || null);
          return true;
        }
        case 'transkript-notiz':
          raum.notiz = String(nachricht.text ?? '').slice(0, HOECHSTENS_NOTIZ);
          return true;
        case 'transkript-leeren':
          setzeZurueck(raum, true);
          sendeStand(name, raum);
          return true;
        case 'transkript-formate-setzen': {
          const neu = nachricht.formate === null ? VORGABE_FORMATE : pruefeFormate(nachricht.formate);
          if (!neu) return true;
          try {
            writeFileSync(formatDatei, JSON.stringify({ formate: neu }, null, 2) + '\n', 'utf8');
          } catch (fehler) {
            console.error(`Ausgabeformate lassen sich nicht speichern (${formatDatei}): ${fehler.message}`);
            ws.send(
              JSON.stringify({
                t: 'transkript-formate-fehler',
                text: `Der Server kann die Datei nicht schreiben (${formatDatei}).`,
              }),
            );
            return true;
          }
          formate = neu;
          sende(null, formatNachricht());
          return true;
        }
        case 'transkript-modelle-holen':
          void holeModelle().then((modelle) => {
            if (ws.readyState === ws.OPEN) ws.send(JSON.stringify({ t: 'transkript-modelle', modelle }));
          });
          return true;
        case 'transkript-modell-setzen': {
          const neu = nachricht.modell === null ? vorgabeModell : pruefeModellname(nachricht.modell);
          if (!neu) return true;
          try {
            if (nachricht.modell === null) {
              if (existsSync(modellDatei)) unlinkSync(modellDatei);
            } else {
              writeFileSync(modellDatei, JSON.stringify({ modell: neu }, null, 2) + '\n', 'utf8');
            }
          } catch (fehler) {
            console.error(`Modellwahl lässt sich nicht speichern (${modellDatei}): ${fehler.message}`);
            ws.send(
              JSON.stringify({
                t: 'transkript-modell-fehler',
                text: `Der Server kann die Datei nicht schreiben (${modellDatei}).`,
              }),
            );
            return true;
          }
          modell.modell = neu;
          console.log(`Transkription: schreibt jetzt mit ${neu}.`);
          sende(null, formatNachricht());
          return true;
        }
        case 'transkript-normbefunde-setzen': {
          const neu =
            nachricht.normbefunde === null ? VORGABE_NORMBEFUNDE : pruefeNormbefunde(nachricht.normbefunde);
          if (!neu) return true;
          try {
            writeFileSync(befundDatei, JSON.stringify({ normbefunde: neu }, null, 2) + '\n', 'utf8');
          } catch (fehler) {
            console.error(`Normalbefunde lassen sich nicht speichern (${befundDatei}): ${fehler.message}`);
            ws.send(
              JSON.stringify({
                t: 'transkript-normbefunde-fehler',
                text: `Der Server kann die Datei nicht schreiben (${befundDatei}).`,
              }),
            );
            return true;
          }
          normbefunde = neu;
          sende(null, befundNachricht());
          return true;
        }
        default:
          return true;
      }
    },

    /** Ton vom Mikrofon: 16 kHz, 16 Bit, mono, Little Endian. */
    beiTon(name, ws, daten) {
      const raum = raeume.get(name);
      if (!raum || raum.mikro !== ws || raum.lage !== 'laeuft' || daten.length < 2) return;
      raum.sekunden += daten.length / 2 / ABTASTRATE;
      if (dolmetscherHoert(name)) {
        // Der Dolmetscher erkennt schon; seine Äußerungen kommen über beiDolmetscherZeile.
        if (raum.rahmen.length) schneide(name, raum);
        return;
      }
      const neu = new Int16Array(Math.floor(daten.length / 2));
      for (let i = 0; i < neu.length; i++) neu[i] = daten.readInt16LE(i * 2);
      let alles = neu;
      if (raum.rest.length) {
        alles = new Int16Array(raum.rest.length + neu.length);
        alles.set(raum.rest);
        alles.set(neu, raum.rest.length);
      }
      let ab = 0;
      for (; ab + RAHMEN <= alles.length; ab += RAHMEN) {
        beiRahmen(name, raum, alles.slice(ab, ab + RAHMEN));
      }
      raum.rest = alles.slice(ab);
    },

    /** Das aufnehmende Fenster ist weg (geschlossen, neu geladen): anhalten, nichts verlieren. */
    beiAbmeldung(name, ws) {
      const raum = raeume.get(name);
      if (raum?.mikro !== ws) return;
      raum.mikro = null;
      if (raum.lage === 'laeuft') {
        schneide(name, raum);
        raum.lage = 'pause';
      }
      sendeStand(name, raum);
    },

    /** Der Relay räumt einen verlassenen Raum auf: Mitschrift vergessen. */
    vergiss(name) {
      const raum = raeume.get(name);
      if (raum) setzeZurueck(raum, true);
      raeume.delete(name);
    },
  };
}
