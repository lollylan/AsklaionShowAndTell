// Dolmetscher: Live-Übersetzung des Gesprächs zwischen Arzt und Patient.
//
// Das Arztfenster schickt den Ton seines Mikrofons (16 kHz, 16 Bit, mono) als binäre
// Nachrichten über die Sync-Verbindung seines Raums. Hier wird der Ton an Sprechpausen in
// Äußerungen geschnitten; jede Äußerung geht an die Spracherkennung und danach an die
// Übersetzung. Das Ergebnis bekommen alle Fenster desselben Raums – und nur diese.
//
// Wer gesprochen hat, verrät die Sprache: Die Erkennung darf nur zwischen Deutsch und der
// Sprache des Patienten wählen. Deutsch ist der Arzt, die andere Sprache der Patient.
//
// Datenschutz: Ton und Text liegen nur im Arbeitsspeicher. Nichts wird auf die Platte
// geschrieben oder protokolliert. „Neue Sitzung“ löscht das Gespräch, ein verlassener Raum
// verliert es mit dem Aufräumen des Relays. Erkennung und Übersetzung laufen auf den
// Adressen aus den Einstellungen (server/einstellungen.mjs), in der Vorgabe auf diesem Rechner.

const ABTASTRATE = 16000;
const RAHMEN = 480; // 30 ms
const RAHMEN_MS = 30;
/** So viel Ton vor dem erkannten Sprechbeginn kommt mit, damit kein Anlaut fehlt. */
const VORLAUF_RAHMEN = 10;
/** Erst nach so vielen lauten Rahmen in Folge gilt: Hier spricht jemand. */
const START_RAHMEN = 3;
/** Kürzere Geräusche (Husten, Tür) werden verworfen. */
const MINDEST_SPRACH_RAHMEN = 8;
const MINDEST_PEGEL = 0.006;
const HOECHSTENS_ZEILEN = 200;
/** Für so viele letzte Äußerungen bleibt der Ton im Speicher (für „anderer Sprecher“). */
const TON_BEHALTEN = 6;

const SPRACHNAMEN = {
  de: 'German',
  en: 'English',
  fr: 'French',
  tr: 'Turkish',
  ru: 'Russian',
  uk: 'Ukrainian',
  pl: 'Polish',
  ro: 'Romanian',
  ar: 'Arabic',
  fa: 'Persian (Farsi)',
  zh: 'Chinese (Simplified)',
  ja: 'Japanese',
  ko: 'Korean',
  // Nur im Dolmetscher (DOLMETSCHER_SPRACHEN in src/sprachen/sprachen.ts).
  es: 'Spanish',
  it: 'Italian',
  pt: 'Portuguese',
  el: 'Greek',
  bg: 'Bulgarian',
  hr: 'Croatian',
  sr: 'Serbian',
  hu: 'Hungarian',
  cs: 'Czech',
  vi: 'Vietnamese',
  hi: 'Hindi',
  sq: 'Albanian',
  ur: 'Urdu',
  ta: 'Tamil',
  so: 'Somali',
  ps: 'Pashto',
};

// Fremde Whisper-Server nennen die Sprache teils beim Namen statt beim Kürzel.
const KUERZEL = Object.fromEntries(
  Object.entries(SPRACHNAMEN).map(([code, name]) => [name.split(' ')[0].toLowerCase(), code]),
);
const alsKuerzel = (roh) => {
  const text = String(roh ?? '').trim().toLowerCase();
  return KUERZEL[text] ?? text.slice(0, 2);
};

// Was Whisper bei Stille oder Rauschen gern erfindet (Abspann-Texte aus den Trainingsvideos).
export const ERFUNDEN = [
  /untertitel/i,
  /amara\.org/i,
  /vielen dank f(ü|ue)rs zusch/i,
  /bis zum n(ä|ae)chsten mal/i,
  /thanks? (you )?for watching/i,
  /sous-titres/i,
  /субтитры/i,
  /продолжение следует/i,
  /altyaz/i,
  /napisy/i,
  /ترجمة نانسي/,
  /字幕/,
  /ご視聴ありがとう/,
  /시청해 ?주셔서/,
  // nur Satzzeichen (\W wäre falsch: das träfe auch arabische oder chinesische Schrift)
  /^[^\p{L}\p{N}]*$/u,
];

export function alsWav(pcm) {
  const kopf = Buffer.alloc(44);
  const laenge = pcm.length * 2;
  kopf.write('RIFF', 0);
  kopf.writeUInt32LE(36 + laenge, 4);
  kopf.write('WAVEfmt ', 8);
  kopf.writeUInt32LE(16, 16);
  kopf.writeUInt16LE(1, 20); // PCM
  kopf.writeUInt16LE(1, 22); // mono
  kopf.writeUInt32LE(ABTASTRATE, 24);
  kopf.writeUInt32LE(ABTASTRATE * 2, 28);
  kopf.writeUInt16LE(2, 32);
  kopf.writeUInt16LE(16, 34);
  kopf.write('data', 36);
  kopf.writeUInt32LE(laenge, 40);
  return Buffer.concat([kopf, Buffer.from(pcm.buffer, pcm.byteOffset, laenge)]);
}

export function verbinde(rahmen) {
  const ganz = new Int16Array(rahmen.length * RAHMEN);
  rahmen.forEach((r, i) => ganz.set(r, i * RAHMEN));
  return ganz;
}

export async function hole(url, optionen, zeitMs) {
  const antwort = await fetch(url, { ...optionen, signal: AbortSignal.timeout(zeitMs) });
  if (!antwort.ok) {
    const text = await antwort.text().catch(() => '');
    throw new Error(`Antwort ${antwort.status} ${text.slice(0, 200)}`);
  }
  return antwort.json();
}

/**
 * @param {typeof import('./einstellungen.mjs').VORGABEN.dolmetscher} einstellungen
 * @param {(raum: string, nachricht: object) => void} sende  an alle Fenster des Raums
 * @param {(raum: string, zeile: any, weg: boolean) => void} [beiZeile]  jede neue, geänderte oder
 *   entfernte Äußerung – so schreibt der Transkriptionsassistent mit, ohne selbst zu erkennen
 */
export function erzeugeDolmetscher(einstellungen, sende, beiZeile) {
  const { erkennung, uebersetzung } = einstellungen;
  const pauseRahmen = Math.max(8, Math.round(einstellungen.pauseMs / RAHMEN_MS));
  const hoechstRahmen = Math.round(einstellungen.hoechstdauerMs / RAHMEN_MS);
  /** @type {Map<string, any>} */
  const raeume = new Map();

  const hole_ = (name) => {
    let raum = raeume.get(name);
    if (!raum) {
      raum = {
        zeilen: [],
        ton: new Map(),
        mikro: null,
        patient: 'de',
        naechste: 1,
        fehler: null,
        erkennen: Promise.resolve(),
        // Sprechpausen-Erkennung
        rest: new Int16Array(0),
        vorlauf: [],
        aeusserung: null,
        laut: 0,
        still: 0,
        sprachRahmen: 0,
        rauschen: 0.002,
      };
      raeume.set(name, raum);
    }
    return raum;
  };

  const kopf = (schluessel) => (schluessel ? { Authorization: `Bearer ${schluessel}` } : {});

  async function erkenne(pcm, sprachen) {
    const formular = new FormData();
    formular.append('file', new Blob([alsWav(pcm)], { type: 'audio/wav' }), 'ton.wav');
    formular.append('model', erkennung.modell);
    formular.append('response_format', 'verbose_json');
    formular.append('temperature', '0');
    if (sprachen.length === 1) formular.append('language', sprachen[0]);
    else formular.append('languages', sprachen.join(','));
    const ergebnis = await hole(
      erkennung.url,
      { method: 'POST', headers: kopf(erkennung.schluessel), body: formular },
      60000,
    );
    return { text: String(ergebnis.text ?? '').trim(), sprache: alsKuerzel(ergebnis.language) };
  }

  async function uebersetze(text, von, nach, sprecher, vorher) {
    const rolle = sprecher === 'arzt' ? 'doctor' : 'patient';
    const system =
      `You are a professional medical interpreter in a German general practice. ` +
      `Translate what the ${rolle} says from ${SPRACHNAMEN[von] ?? von} into ${SPRACHNAMEN[nach] ?? nach}. ` +
      `Translate faithfully and completely, in natural, plain spoken language. ` +
      `Keep names, medication names, numbers, doses and units exactly. ` +
      `Do not answer questions, do not add, omit, soften or explain anything. ` +
      `Output only the translation, nothing else.`;
    const zusammenhang = vorher.length
      ? `Conversation so far (context only, do not translate):\n${vorher.join('\n')}\n\n`
      : '';
    const ergebnis = await hole(
      uebersetzung.url,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...kopf(uebersetzung.schluessel) },
        body: JSON.stringify({
          model: uebersetzung.modell,
          temperature: 0,
          stream: false,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: `${zusammenhang}Translate this:\n${text}` },
          ],
          ...Object.fromEntries(Object.entries(uebersetzung.zusatz).filter(([, wert]) => wert !== null)),
        }),
      },
      90000,
    );
    const roh = String(ergebnis.choices?.[0]?.message?.content ?? '');
    // Manche Modelle denken laut oder setzen Anführungszeichen drumherum.
    return roh
      .replace(/<think>[\s\S]*?<\/think>/g, '')
      .trim()
      .replace(/^["„“»«]+|["“”»«]+$/g, '')
      .trim();
  }

  const meldeFehler = (name, raum, text) => {
    raum.fehler = text;
    sende(name, { t: 'sprache-fehler', text });
  };

  const sendeZeile = (name, zeile) => {
    sende(name, { t: 'sprache-zeile', zeile });
    beiZeile?.(name, zeile, false);
  };

  const entferne = (name, raum, zeile) => {
    raum.zeilen = raum.zeilen.filter((z) => z !== zeile);
    raum.ton.delete(zeile.id);
    sende(name, { t: 'sprache-weg', id: zeile.id });
    beiZeile?.(name, zeile, true);
  };

  /** Erkennen (nacheinander je Raum), dann übersetzen (darf die nächste Erkennung überholen). */
  function verarbeite(name, raum, zeile, sprachen) {
    const pcm = raum.ton.get(zeile.id);
    raum.erkennen = raum.erkennen.then(async () => {
      if (!pcm || !raum.zeilen.includes(zeile)) return;
      let ergebnis;
      try {
        ergebnis = await erkenne(pcm, sprachen);
      } catch (fehler) {
        entferne(name, raum, zeile);
        meldeFehler(
          name,
          raum,
          `Die Spracherkennung antwortet nicht (${erkennung.url}). Läuft sie? Start: uv run sprachdienst/erkennung.py`,
        );
        console.error(`Dolmetscher: Spracherkennung fehlgeschlagen – ${fehler.message}`);
        return;
      }
      if (!raum.zeilen.includes(zeile)) return;
      if (!ergebnis.text || ERFUNDEN.some((muster) => muster.test(ergebnis.text))) {
        entferne(name, raum, zeile);
        return;
      }
      const vonArzt = ergebnis.sprache === 'de';
      zeile.sprecher = vonArzt ? 'arzt' : 'patient';
      zeile.von = vonArzt ? 'de' : sprachen.find((s) => s !== 'de') ?? ergebnis.sprache;
      zeile.nach = vonArzt ? sprachen.find((s) => s !== 'de') ?? raum.patient : 'de';
      zeile.original = ergebnis.text;
      zeile.uebersetzung = null;
      zeile.stand = 'uebersetzt';
      if (raum.fehler) {
        raum.fehler = null;
        sende(name, { t: 'sprache-fehler', text: null });
      }
      sendeZeile(name, zeile);

      const stelle = raum.zeilen.indexOf(zeile);
      const vorher = raum.zeilen
        .slice(Math.max(0, stelle - 3), stelle)
        .filter((z) => z.original)
        .map((z) => `${z.sprecher === 'arzt' ? 'Doctor' : 'Patient'}: ${z.original}`);
      const original = zeile.original;
      void uebersetze(original, zeile.von, zeile.nach, zeile.sprecher, vorher)
        .then((text) => {
          if (!raum.zeilen.includes(zeile) || zeile.original !== original) return;
          zeile.uebersetzung = text;
          zeile.stand = 'fertig';
          sendeZeile(name, zeile);
        })
        .catch((fehler) => {
          if (!raum.zeilen.includes(zeile) || zeile.original !== original) return;
          zeile.stand = 'fehler';
          sendeZeile(name, zeile);
          meldeFehler(
            name,
            raum,
            `Die Übersetzung antwortet nicht (${uebersetzung.url}, Modell ${uebersetzung.modell}). Läuft Ollama?`,
          );
          console.error(`Dolmetscher: Übersetzung fehlgeschlagen – ${fehler.message}`);
        });
    });
  }

  function schliesseAeusserung(name, raum) {
    const rahmen = raum.aeusserung;
    const genug = raum.sprachRahmen >= MINDEST_SPRACH_RAHMEN;
    raum.aeusserung = null;
    raum.laut = 0;
    raum.still = 0;
    raum.sprachRahmen = 0;
    sende(name, { t: 'sprache-aktiv', spricht: false });
    if (!rahmen || !genug || raum.patient === 'de') return;

    const zeile = {
      id: raum.naechste++,
      sprecher: null,
      von: null,
      nach: null,
      original: null,
      uebersetzung: null,
      stand: 'erkennt',
    };
    raum.zeilen.push(zeile);
    while (raum.zeilen.length > HOECHSTENS_ZEILEN) raum.ton.delete(raum.zeilen.shift().id);
    raum.ton.set(zeile.id, verbinde(rahmen));
    for (const id of raum.ton.keys()) {
      if (raum.ton.size <= TON_BEHALTEN) break;
      raum.ton.delete(id);
    }
    sendeZeile(name, zeile);
    verarbeite(name, raum, zeile, ['de', raum.patient]);
  }

  function beiRahmen(name, raum, rahmen) {
    let summe = 0;
    for (let i = 0; i < rahmen.length; i++) summe += rahmen[i] * rahmen[i];
    const pegel = Math.sqrt(summe / rahmen.length) / 32768;
    const schwelle = Math.max(MINDEST_PEGEL, raum.rauschen * 3);

    if (!raum.aeusserung) {
      // Grundrauschen des Raums mitlernen, solange niemand spricht.
      if (pegel < schwelle) raum.rauschen = raum.rauschen * 0.98 + pegel * 0.02;
      raum.vorlauf.push(rahmen);
      if (raum.vorlauf.length > VORLAUF_RAHMEN + START_RAHMEN) raum.vorlauf.shift();
      raum.laut = pegel >= schwelle ? raum.laut + 1 : 0;
      if (raum.laut >= START_RAHMEN) {
        raum.aeusserung = raum.vorlauf;
        raum.vorlauf = [];
        raum.sprachRahmen = raum.laut;
        raum.still = 0;
        sende(name, { t: 'sprache-aktiv', spricht: true });
      }
      return;
    }

    raum.aeusserung.push(rahmen);
    if (pegel >= schwelle * 0.6) {
      raum.still = 0;
      raum.sprachRahmen++;
    } else {
      raum.still++;
    }
    if (raum.still >= pauseRahmen || raum.aeusserung.length >= hoechstRahmen) {
      schliesseAeusserung(name, raum);
    }
  }

  /** Beim Einschalten prüfen, ob beide Dienste da sind, und das Sprachmodell vorwärmen. */
  async function pruefeDienste(name, raum) {
    try {
      await fetch(new URL('/', erkennung.url), { signal: AbortSignal.timeout(4000) });
    } catch {
      meldeFehler(
        name,
        raum,
        `Die Spracherkennung ist nicht erreichbar (${erkennung.url}). Start: uv run sprachdienst/erkennung.py`,
      );
      return;
    }
    try {
      await uebersetze('Guten Tag.', 'de', 'en', 'arzt', []);
    } catch (fehler) {
      meldeFehler(
        name,
        raum,
        `Die Übersetzung ist nicht erreichbar (${uebersetzung.url}, Modell ${uebersetzung.modell}). Läuft Ollama?`,
      );
      console.error(`Dolmetscher: Übersetzung nicht erreichbar – ${fehler.message}`);
    }
  }

  const stand = (raum) => ({
    t: 'sprache-stand',
    verfuegbar: true,
    zeilen: raum.zeilen,
    hoert: raum.mikro !== null,
    fehler: raum.fehler,
  });

  const mikroAus = (name, raum) => {
    raum.mikro = null;
    if (raum.aeusserung) schliesseAeusserung(name, raum);
    raum.rest = new Int16Array(0);
    raum.vorlauf = [];
    raum.laut = 0;
    sende(name, { t: 'sprache-hoert', hoert: false });
  };

  return {
    /** Hört in diesem Raum gerade ein Mikrofon für den Dolmetscher mit? */
    hoert: (name) => Boolean(raeume.get(name)?.mikro),

    /** Ein Fenster ist dazugekommen: aktuellen Stand nur an dieses Fenster. */
    beiHallo(name, ws) {
      ws.send(JSON.stringify(stand(hole_(name))));
    },

    /** @returns {boolean} true, wenn die Nachricht dem Dolmetscher galt */
    beiNachricht(name, ws, rolle, nachricht) {
      if (typeof nachricht.t !== 'string' || !nachricht.t.startsWith('sprache-')) return false;
      if (rolle !== 'arzt') return true;
      const raum = hole_(name);

      if (nachricht.t === 'sprache-mikro') {
        if (nachricht.an) {
          const patient = String(nachricht.patient ?? '').toLowerCase();
          if (!SPRACHNAMEN[patient] || patient === 'de') return true;
          raum.patient = patient;
          // Nur ein Mikrofon je Raum, sonst käme jede Äußerung doppelt.
          if (raum.mikro && raum.mikro !== ws && raum.mikro.readyState === raum.mikro.OPEN) {
            ws.send(JSON.stringify({ t: 'sprache-besetzt' }));
            return true;
          }
          const neu = raum.mikro !== ws;
          raum.mikro = ws;
          if (neu) {
            raum.fehler = null;
            sende(name, { t: 'sprache-fehler', text: null });
            sende(name, { t: 'sprache-hoert', hoert: true });
            void pruefeDienste(name, raum);
          }
        } else if (raum.mikro === ws) {
          mikroAus(name, raum);
        }
        return true;
      }

      if (nachricht.t === 'sprache-leeren') {
        raum.zeilen = [];
        raum.ton.clear();
        raum.aeusserung = null;
        raum.fehler = null;
        sende(name, stand(raum));
        return true;
      }

      // Falsch zugeordnet: dieselbe Aufnahme noch einmal, diesmal in der anderen Sprache.
      if (nachricht.t === 'sprache-tausch') {
        const zeile = raum.zeilen.find((z) => z.id === nachricht.id);
        if (!zeile || !zeile.von || !raum.ton.has(zeile.id)) return true;
        const andere = zeile.von === 'de' ? zeile.nach : 'de';
        zeile.stand = 'erkennt';
        zeile.original = null;
        zeile.uebersetzung = null;
        sendeZeile(name, zeile);
        verarbeite(name, raum, zeile, andere === 'de' ? ['de'] : [andere]);
        return true;
      }
      return true;
    },

    /** Ton vom Mikrofon: 16 kHz, 16 Bit, mono, Little Endian. */
    beiTon(name, ws, daten) {
      const raum = raeume.get(name);
      if (!raum || raum.mikro !== ws || daten.length < 2) return;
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

    beiAbmeldung(name, ws) {
      const raum = raeume.get(name);
      if (raum?.mikro === ws) mikroAus(name, raum);
    },

    /** Der Relay räumt einen verlassenen Raum auf: Gespräch vergessen. */
    vergiss(name) {
      raeume.delete(name);
    },
  };
}
