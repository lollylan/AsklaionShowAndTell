// Nimmt das Mikrofon auf und liefert den Ton als 16 kHz, 16 Bit, mono – in kleinen Stücken,
// so wie server/sprache.mjs und server/transkription.mjs ihn erwarten. Welches Mikrofon,
// wählt man je Rechner unter „Einstellungen“ (src/arzt/Mikrofonwahl.tsx). Gerechnet wird hier fast nichts: Der Rechner im
// Behandlungszimmer reicht den Ton nur weiter.

const ZIELRATE = 16000;

// Läuft im Audio-Thread des Browsers: rechnet auf 16 kHz herunter (Mittelwert über die
// zusammenfallenden Werte) und gibt alle 100 ms ein Stück ab.
const AUFNAHME = `
class Aufnahme extends AudioWorkletProcessor {
  constructor() {
    super();
    this.schritt = sampleRate / ${ZIELRATE};
    this.stelle = 0;
    this.summe = 0;
    this.anzahl = 0;
    this.stueck = new Int16Array(${ZIELRATE / 10});
    this.voll = 0;
  }
  process(eingaben) {
    const kanal = eingaben[0] && eingaben[0][0];
    if (!kanal) return true;
    for (let i = 0; i < kanal.length; i++) {
      this.summe += kanal[i];
      this.anzahl++;
      this.stelle++;
      if (this.stelle >= this.schritt) {
        this.stelle -= this.schritt;
        const wert = Math.max(-1, Math.min(1, this.summe / this.anzahl));
        this.summe = 0;
        this.anzahl = 0;
        this.stueck[this.voll++] = wert * 32767;
        if (this.voll === this.stueck.length) {
          this.port.postMessage(this.stueck.buffer.slice(0));
          this.voll = 0;
        }
      }
    }
    return true;
  }
}
registerProcessor('aufnahme', Aufnahme);
`;

export type MikrofonFehler = 'unsicher' | 'verweigert' | 'fehlt' | 'unbekannt';

/** Für die Meldung im Arztfenster. */
export const MIKROFON_MELDUNG: Record<MikrofonFehler, string> = {
  unsicher:
    'Der Browser gibt das Mikrofon nur auf diesem Rechner (localhost) oder über https frei. Für das Praxisnetz muss der Server mit Zertifikat laufen.',
  verweigert:
    'Das Mikrofon ist für diese Seite gesperrt. Bitte in der Adresszeile des Browsers erlauben und noch einmal einschalten.',
  fehlt: 'Es wurde kein Mikrofon gefunden.',
  unbekannt: 'Das Mikrofon lässt sich nicht starten.',
};

function deute(fehler: unknown): MikrofonFehler {
  const name = fehler instanceof DOMException ? fehler.name : '';
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'verweigert';
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'fehlt';
  return 'unbekannt';
}

const GERAET_SPEICHER = 'aufklaerung.mikrofon';

/** Das an diesem Rechner gewählte Eingangsmikrofon (deviceId), '' = Standardgerät des Systems. */
export function liesMikrofonwahl(): string {
  try {
    return localStorage.getItem(GERAET_SPEICHER) ?? '';
  } catch {
    return '';
  }
}

export function merkeMikrofonwahl(id: string) {
  try {
    if (id) localStorage.setItem(GERAET_SPEICHER, id);
    else localStorage.removeItem(GERAET_SPEICHER);
  } catch {
    // Ohne Speicher gilt das Standardgerät.
  }
}

/**
 * Öffnet das gewählte Mikrofon. Ist es nicht (mehr) angeschlossen, das Standardgerät – lieber
 * mit dem falschen Mikrofon mithören als gar nicht. Wirft einen MikrofonFehler.
 */
export async function oeffneMikrofon(geraet = liesMikrofonwahl()): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) {
    throw 'unsicher' satisfies MikrofonFehler;
  }
  const grund = { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true };
  try {
    if (geraet) {
      try {
        return await navigator.mediaDevices.getUserMedia({
          audio: { ...grund, deviceId: { exact: geraet } },
        });
      } catch (fehler) {
        if (deute(fehler) !== 'fehlt') throw fehler;
      }
    }
    return await navigator.mediaDevices.getUserMedia({ audio: grund });
  } catch (fehler) {
    throw deute(fehler);
  }
}

async function starteAufnahme(beiTon: (pcm: ArrayBuffer) => void): Promise<() => void> {
  const strom = await oeffneMikrofon();
  const kontext = new AudioContext();
  const adresse = URL.createObjectURL(new Blob([AUFNAHME], { type: 'text/javascript' }));
  const beende = () => {
    strom.getTracks().forEach((spur) => spur.stop());
    void kontext.close().catch(() => {});
  };
  try {
    await kontext.audioWorklet.addModule(adresse);
    const quelle = kontext.createMediaStreamSource(strom);
    const aufnahme = new AudioWorkletNode(kontext, 'aufnahme', { numberOfOutputs: 1 });
    aufnahme.port.onmessage = (ereignis: MessageEvent<ArrayBuffer>) => beiTon(ereignis.data);
    // Stumm an den Ausgang hängen, damit der Browser den Knoten sicher durchrechnet.
    const stumm = kontext.createGain();
    stumm.gain.value = 0;
    quelle.connect(aufnahme).connect(stumm).connect(kontext.destination);
    if (kontext.state === 'suspended') await kontext.resume();
  } catch {
    beende();
    throw 'unbekannt' satisfies MikrofonFehler;
  } finally {
    URL.revokeObjectURL(adresse);
  }
  return beende;
}

/** Lautstärke eines Tonstücks als Anzeigewert von 0 (still) bis 1 (sehr laut). */
export function pegelVon(pcm: Int16Array): number {
  let summe = 0;
  for (let i = 0; i < pcm.length; i++) summe += pcm[i] * pcm[i];
  const rms = Math.sqrt(summe / Math.max(1, pcm.length)) / 32768;
  // Sprache liegt meist zwischen 0,01 und 0,2; die Wurzel spreizt den leisen Bereich.
  return Math.min(1, Math.sqrt(rms * 4));
}

// Eine Leitung für alle: Dolmetscher und Transkriptionsassistent hören über dasselbe Mikrofon
// und dieselbe Verbindung mit. Der Ton geht deshalb nur einmal hinaus, egal wie viele zuhören;
// der Server verteilt ihn (server/relay.mjs).
interface Leitung {
  nutzer: number;
  ziel: (pcm: ArrayBuffer) => void;
  /** Wer die Lautstärke sehen will (0 bis 1), z. B. für eine Pegelanzeige. */
  pegelhoerer: Set<(pegel: number) => void>;
  bereit: Promise<() => void>;
}
let leitung: Leitung | null = null;

/**
 * Startet die Aufnahme oder klinkt sich in die laufende ein. Liefert eine Funktion, die den
 * eigenen Anteil wieder freigibt; mit dem letzten Nutzer geht das Mikrofon aus. Wirft einen
 * MikrofonFehler, wenn es nicht geht.
 */
export async function starteMikrofon(
  beiTon: (pcm: ArrayBuffer) => void,
  beiPegel?: (pegel: number) => void,
): Promise<() => void> {
  if (!leitung) {
    const neu: Leitung = {
      nutzer: 0,
      ziel: beiTon,
      pegelhoerer: new Set(),
      bereit: Promise.resolve(() => {}),
    };
    neu.bereit = starteAufnahme((pcm) => {
      if (neu.pegelhoerer.size > 0) {
        const pegel = pegelVon(new Int16Array(pcm));
        neu.pegelhoerer.forEach((h) => h(pegel));
      }
      neu.ziel(pcm);
    });
    neu.bereit.catch(() => {
      if (leitung === neu) leitung = null;
    });
    leitung = neu;
  }
  const meine = leitung;
  meine.nutzer++;
  meine.ziel = beiTon;
  if (beiPegel) meine.pegelhoerer.add(beiPegel);
  let stopp: () => void;
  try {
    stopp = await meine.bereit;
  } catch (fehler) {
    meine.nutzer--;
    throw fehler;
  }
  let frei = false;
  return () => {
    if (frei) return;
    frei = true;
    if (beiPegel) meine.pegelhoerer.delete(beiPegel);
    if (--meine.nutzer > 0) return;
    stopp();
    if (leitung === meine) leitung = null;
  };
}
