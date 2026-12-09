// Der Transkriptionsassistent im Browser: hält, was der Server über die Mitschrift dieses
// Raums meldet (server/transkription.mjs), und steuert im Arztfenster das Mikrofon.
//
// Anders als der Dolmetscher steht davon nichts im Sitzungszustand: Der Patientenbildschirm
// erfährt nichts, Text und Stand gehen nur an Steuerfenster.

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Nebennachricht, Sitzung } from '../kern/sitzung';
import { MIKROFON_MELDUNG, starteMikrofon, type MikrofonFehler } from '../dolmetscher/mikrofon';

export interface Format {
  id: string;
  name: string;
  /** Die Anweisung an das Sprachmodell: bestimmt, wie die Dokumentation aussieht. */
  prompt: string;
}

/** Ein Modell, das der Sprachmodell-Server (meist Ollama) anbietet. */
export interface Sprachmodell {
  name: string;
  /** Parametergröße laut Ollama („12.2B“), leer, wenn unbekannt. */
  groesse: string;
}

/** Ein Normalbefund zum Anklicken: Der Text kommt als Zeile in die Notizen. */
export interface Normbefund {
  id: string;
  name: string;
  /** Schlüssel einer Zeichnung aus Normbefunde.tsx. */
  bild: string;
  text: string;
}

/** Ein geprüfter Kode aus dem Abschnitt LD. */
export interface LdKode {
  kode: string;
  /** Diagnosesicherheit: G, V, A oder Z. */
  endung: string;
  /** Klassentitel aus dem Katalog. */
  titel: string;
  /** Die Diagnose, wie das Sprachmodell sie benannt hatte. */
  diagnose: string;
  /** bestaetigt = Kode des Modells passt, zugeordnet = aus dem Katalog gewählt, ungeprueft = nur vorhanden. */
  art: 'bestaetigt' | 'zugeordnet' | 'ungeprueft';
}

/** Ergebnis der ICD-Prüfung von LD (nur, wenn der Server einen Katalog hat). */
export interface LdPruefung {
  katalog: string;
  kodes: LdKode[];
  /** Diagnosen, zu denen sich kein Kode fand; sie stehen nicht in der Dokumentation. */
  offen: string[];
}

export type Lage = 'aus' | 'laeuft' | 'pause' | 'schreibt' | 'fertig';

export interface Transkript {
  /** false, wenn der Server keine Transkription anbietet (abgeschaltet, alte Fassung, Demo). */
  verfuegbar: boolean;
  lage: Lage;
  /** Was bisher erkannt wurde. */
  text: string;
  /** So viele Abschnitte sind aufgenommen, aber noch nicht erkannt. */
  offen: number;
  /** Aufgenommene Zeit, Stand der letzten Meldung. */
  sekunden: number;
  /** Zeitpunkt (Date.now()) dieser Meldung, damit die Uhr dazwischen weiterläuft. */
  seit: number;
  ergebnis: string;
  ld: LdPruefung | null;
  /** id des Formats der letzten Dokumentation. */
  format: string | null;
  /** Kontext und Notizen des Arztes, wie der Server sie kennt (nach dem Neuladen). */
  notiz: string;
  fehler: string | null;
  formate: Format[];
  dienste: { erkennung: string; zusammenfassung: string; modell: string; vorgabe?: string } | null;
  /** Modelle, die der Sprachmodell-Server anbietet; undefined = noch nicht gefragt, null = nicht erreichbar. */
  modelle: Sprachmodell[] | null | undefined;
  /** Zeitpunkt der letzten Modellliste, damit auch eine unveränderte Antwort ankommt. */
  modelleSeit: number;
  /** Meldung nach dem Umstellen des Modells, null = hat geklappt. */
  modellFehler: string | null;
  /** Meldung nach dem Speichern der Formate, null = hat geklappt. */
  formatFehler: string | null;
  /** Die Normalbefunde der Praxis, in der Reihenfolge der Leiste. */
  normbefunde: Normbefund[];
  normbefundFehler: string | null;
}

const LEER: Transkript = {
  verfuegbar: false,
  lage: 'aus',
  text: '',
  offen: 0,
  sekunden: 0,
  seit: 0,
  ergebnis: '',
  ld: null,
  format: null,
  notiz: '',
  fehler: null,
  formate: [],
  dienste: null,
  modelle: undefined,
  modelleSeit: 0,
  modellFehler: null,
  formatFehler: null,
  normbefunde: [],
  normbefundFehler: null,
};

/** Die Mitschrift dieses Raums, laufend aktualisiert. */
export function useTranskript(sitzung: Sitzung): Transkript {
  const [transkript, setTranskript] = useState<Transkript>(LEER);

  useEffect(
    () =>
      sitzung.beiNachricht((n: Nebennachricht) => {
        setTranskript((alt) => {
          switch (n.t) {
            case 'transkript-stand':
              return {
                ...alt,
                verfuegbar: true,
                lage: n.lage as Lage,
                text: String(n.text ?? ''),
                offen: Number(n.offen) || 0,
                sekunden: Number(n.sekunden) || 0,
                seit: Date.now(),
                ergebnis: String(n.ergebnis ?? ''),
                ld: (n.ld as LdPruefung | null) ?? null,
                format: (n.format as string | null) ?? null,
                notiz: String(n.notiz ?? ''),
                fehler: (n.fehler as string | null) ?? null,
              };
            case 'transkript-ergebnis':
              return { ...alt, ergebnis: String(n.text ?? '') };
            case 'transkript-formate':
              return {
                ...alt,
                verfuegbar: true,
                formate: (n.formate as Format[]) ?? [],
                dienste: (n.dienste as Transkript['dienste']) ?? null,
                formatFehler: null,
                modellFehler: null,
              };
            case 'transkript-modelle':
              return { ...alt, modelle: (n.modelle as Sprachmodell[] | null) ?? null, modelleSeit: Date.now() };
            case 'transkript-modell-fehler':
              return { ...alt, modellFehler: String(n.text ?? '') };
            case 'transkript-formate-fehler':
              return { ...alt, formatFehler: String(n.text ?? '') };
            case 'transkript-normbefunde':
              return { ...alt, normbefunde: (n.normbefunde as Normbefund[]) ?? [], normbefundFehler: null };
            case 'transkript-normbefunde-fehler':
              return { ...alt, normbefundFehler: String(n.text ?? '') };
            default:
              return alt;
          }
        });
      }),
    [sitzung],
  );

  return transkript;
}

const FORMAT_SPEICHER = 'aufklaerung.transkription.format';

/** Das Format, mit dem dieser Rechner dokumentiert; ohne Wahl das erste der Praxis. */
export function useFormatwahl(formate: Format[]): [string, (id: string) => void] {
  const [gewaehlt, setGewaehlt] = useState(() => {
    try {
      return localStorage.getItem(FORMAT_SPEICHER) ?? '';
    } catch {
      return '';
    }
  });
  const waehle = useCallback((id: string) => {
    setGewaehlt(id);
    try {
      localStorage.setItem(FORMAT_SPEICHER, id);
    } catch {
      // Ohne Speicher gilt die Wahl, bis das Fenster geschlossen wird.
    }
  }, []);
  const gueltig = formate.some((f) => f.id === gewaehlt) ? gewaehlt : (formate[0]?.id ?? '');
  return [gueltig, waehle];
}

export type AufnahmeLage =
  | { art: 'aus' }
  | { art: 'startet' }
  | { art: 'an' }
  /** Ein anderes Steuerfenster dieses Raums nimmt schon auf. */
  | { art: 'besetzt' }
  | { art: 'fehler'; text: string };

/**
 * Arztfenster: Dieses Fenster nimmt auf, solange `an` gilt, und schickt den Ton an den Server.
 * `beiEnde` meldet, dass die Aufnahme ohne Zutun dieses Fensters geendet hat (ein anderes
 * Steuerfenster hat angehalten oder beendet, das Mikrofon ließ sich nicht starten).
 */
export function useAufnahme(
  sitzung: Sitzung,
  an: boolean,
  format: string,
  lage: Lage,
  verbunden: boolean,
  beiEnde: () => void,
): { stand: AufnahmeLage; pegel: number } {
  const [stand, setStand] = useState<AufnahmeLage>({ art: 'aus' });
  const [pegel, setPegel] = useState(0);
  // Format und Rückruf sollen die laufende Aufnahme nicht neu starten.
  const formatJetzt = useRef(format);
  formatJetzt.current = format;
  const ende = useRef(beiEnde);
  ende.current = beiEnde;
  /** Der Server hat diese Aufnahme bestätigt (Lage „laeuft“ gesehen). */
  const bestaetigt = useRef(false);

  useEffect(() => {
    if (!an || !verbunden) {
      if (!an) setStand((alt) => (alt.art === 'fehler' || alt.art === 'besetzt' ? alt : { art: 'aus' }));
      return;
    }
    let abgebrochen = false;
    let beende: (() => void) | null = null;
    bestaetigt.current = false;
    setStand({ art: 'startet' });

    const abmelden = sitzung.beiNachricht((n) => {
      if (n.t === 'transkript-besetzt') {
        setStand({ art: 'besetzt' });
        ende.current();
      }
    });

    // Das Mikrofon liefert zehn Stücke je Sekunde; die Anzeige fällt weich ab.
    let gezeigt = 0;
    const zeigePegel = (neu: number) => {
      gezeigt = Math.max(neu, gezeigt * 0.7);
      setPegel(Math.round(gezeigt * 20) / 20);
    };

    starteMikrofon((pcm) => sitzung.sende(pcm), zeigePegel)
      .then((stopp) => {
        if (abgebrochen) {
          stopp();
          return;
        }
        beende = stopp;
        sitzung.sende({ t: 'transkript-start', format: formatJetzt.current });
        setStand({ art: 'an' });
      })
      .catch((fehler: MikrofonFehler) => {
        if (abgebrochen) return;
        setStand({ art: 'fehler', text: MIKROFON_MELDUNG[fehler] ?? MIKROFON_MELDUNG.unbekannt });
        ende.current();
      });

    return () => {
      abgebrochen = true;
      bestaetigt.current = false;
      abmelden();
      setPegel(0);
      if (!beende) return;
      beende();
      // Ohne Mikrofon läuft nichts weiter: anhalten. Wurde gerade beendet, überhört der
      // Server das.
      sitzung.sende({ t: 'transkript-pause' });
    };
  }, [sitzung, an, verbunden]);

  // Hält ein anderes Fenster an oder beendet es, geht auch hier das Mikrofon aus.
  useEffect(() => {
    if (!an) return;
    if (lage === 'laeuft') bestaetigt.current = true;
    else if (bestaetigt.current) ende.current();
  }, [an, lage]);

  return { stand, pegel };
}

/** 75 → „1:15“. */
export const alsDauer = (sekunden: number) =>
  `${Math.floor(sekunden / 60)}:${String(Math.floor(sekunden % 60)).padStart(2, '0')}`;
