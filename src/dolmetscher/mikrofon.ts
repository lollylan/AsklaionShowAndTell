// Nimmt das Mikrofon auf und liefert den Ton als 16 kHz, 16 Bit, mono – in kleinen Stücken,
// so wie server/sprache.mjs ihn erwartet. Gerechnet wird hier fast nichts: Der Rechner im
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

/**
 * Startet die Aufnahme. Liefert eine Funktion, die sie wieder beendet und das Mikrofon
 * freigibt. Wirft einen MikrofonFehler, wenn es nicht geht.
 */
export async function starteMikrofon(beiTon: (pcm: ArrayBuffer) => void): Promise<() => void> {
  if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) {
    throw 'unsicher' satisfies MikrofonFehler;
  }
  let strom: MediaStream;
  try {
    strom = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
  } catch (fehler) {
    throw deute(fehler);
  }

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
