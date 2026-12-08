import { useCallback, useEffect, useRef, useState } from 'react';
import { Mic, Square } from 'lucide-react';
import {
  MIKROFON_MELDUNG,
  liesMikrofonwahl,
  merkeMikrofonwahl,
  oeffneMikrofon,
  pegelVon,
  type MikrofonFehler,
} from '../dolmetscher/mikrofon';

/**
 * Einstellungen: welches Mikrofon dieser Rechner für Dolmetscher und Transkriptionsassistent
 * nimmt – das eingebaute, ein Konferenzmikrofon, das des angeschlossenen Roboters … Der
 * Browser nennt die Namen der Geräte erst, wenn das Mikrofon einmal freigegeben wurde.
 */
export function Mikrofonwahl() {
  const [geraete, setGeraete] = useState<MediaDeviceInfo[]>([]);
  const [wahl, setWahl] = useState(liesMikrofonwahl);
  const [fehler, setFehler] = useState<string | null>(null);
  const [pegel, setPegel] = useState<number | null>(null);
  const beendeTest = useRef<(() => void) | null>(null);

  const liesGeraete = useCallback(async () => {
    try {
      const alle = await navigator.mediaDevices.enumerateDevices();
      setGeraete(alle.filter((g) => g.kind === 'audioinput' && g.deviceId !== 'default'));
    } catch {
      setGeraete([]);
    }
  }, []);

  useEffect(() => {
    if (!navigator.mediaDevices?.enumerateDevices) {
      setFehler(MIKROFON_MELDUNG.unsicher);
      return;
    }
    void liesGeraete();
    navigator.mediaDevices.addEventListener('devicechange', liesGeraete);
    return () => {
      navigator.mediaDevices.removeEventListener('devicechange', liesGeraete);
      beendeTest.current?.();
    };
  }, [liesGeraete]);

  const stoppeTest = () => {
    beendeTest.current?.();
    beendeTest.current = null;
    setPegel(null);
  };

  /** Öffnet das Mikrofon; nebenbei gibt der Browser danach die Gerätenamen heraus. */
  const starteTest = async (geraet: string) => {
    stoppeTest();
    setFehler(null);
    try {
      const strom = await oeffneMikrofon(geraet);
      const kontext = new AudioContext();
      const messer = kontext.createAnalyser();
      messer.fftSize = 2048;
      kontext.createMediaStreamSource(strom).connect(messer);
      const werte = new Float32Array(messer.fftSize);
      const stueck = new Int16Array(messer.fftSize);
      const takt = window.setInterval(() => {
        messer.getFloatTimeDomainData(werte);
        for (let i = 0; i < werte.length; i++) stueck[i] = Math.max(-1, Math.min(1, werte[i])) * 32767;
        setPegel(pegelVon(stueck));
      }, 100);
      beendeTest.current = () => {
        window.clearInterval(takt);
        strom.getTracks().forEach((spur) => spur.stop());
        void kontext.close().catch(() => {});
      };
      setPegel(0);
      void liesGeraete();
    } catch (grund) {
      setFehler(MIKROFON_MELDUNG[grund as MikrofonFehler] ?? MIKROFON_MELDUNG.unbekannt);
    }
  };

  const waehle = (id: string) => {
    setWahl(id);
    merkeMikrofonwahl(id);
    if (pegel !== null) void starteTest(id);
  };

  const namenlos = geraete.length > 0 && geraete.every((g) => !g.label);
  const gemerktFehlt = wahl !== '' && !namenlos && !geraete.some((g) => g.deviceId === wahl);

  return (
    <section className="einstellungen" aria-labelledby="einstellungen-mikrofon">
      <h2 id="einstellungen-mikrofon">Eingangsmikrofon</h2>
      <p className="einstellungen__erklaerung">
        Über dieses Mikrofon hören Dolmetscher und Transkriptionsassistent an diesem Rechner mit. Ein
        Konferenzmikrofon in der Tischmitte versteht beide Seiten am besten. Ist ein Roboter an
        diesem Rechner angeschlossen, steht auch sein Mikrofon in der Liste. Eine neue Wahl gilt ab
        dem nächsten Einschalten.
      </p>

      <label className="einstellungen__feld">
        <span>Mikrofon</span>
        <select value={gemerktFehlt ? '?' : wahl} onChange={(e) => waehle(e.target.value)}>
          <option value="">Standardgerät des Systems</option>
          {gemerktFehlt && (
            <option value="?" disabled>
              Gewähltes Mikrofon ist nicht angeschlossen
            </option>
          )}
          {!namenlos &&
            geraete.map((g, i) => (
              <option key={g.deviceId} value={g.deviceId}>
                {g.label || `Mikrofon ${i + 1}`}
              </option>
            ))}
        </select>
      </label>
      {gemerktFehlt && (
        <p className="einstellungen__klein">
          Solange es fehlt, hört das Standardgerät mit. Wieder angeschlossen, gilt die Wahl erneut.
        </p>
      )}

      <div className="einstellungen__reihe">
        {pegel === null ? (
          <button type="button" className="knopf" onClick={() => void starteTest(wahl)}>
            <Mic size={18} strokeWidth={1.75} aria-hidden="true" />
            {namenlos ? 'Mikrofone anzeigen und testen' : 'Mikrofon testen'}
          </button>
        ) : (
          <>
            <button type="button" className="knopf" aria-pressed="true" onClick={stoppeTest}>
              <Square size={16} strokeWidth={2} aria-hidden="true" />
              Test beenden
            </button>
            <span className="mikrotest" role="meter" aria-label="Lautstärke" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pegel * 100)}>
              <i style={{ scale: `${pegel} 1` }} />
            </span>
          </>
        )}
      </div>
      {pegel !== null && (
        <p className="einstellungen__klein">
          Sprechen Sie vom Platz des Patienten aus: Der Balken sollte deutlich ausschlagen. Der Test
          wird nicht aufgenommen und nicht übertragen.
        </p>
      )}
      {fehler && (
        <p className="meldung" role="alert">
          {fehler}
        </p>
      )}
    </section>
  );
}
