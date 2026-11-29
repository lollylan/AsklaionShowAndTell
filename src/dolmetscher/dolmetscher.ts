// Der Dolmetscher im Browser: hält das übersetzte Gespräch eines Raums, so wie der Server es
// meldet (server/sprache.mjs), und steuert im Arztfenster das Mikrofon.
//
// Ein- und ausgeschaltet wird über den Sitzungszustand (zustand.dolmetscher), damit beide
// Bildschirme das Gespräch gleichzeitig ein- und ausblenden. Der Text selbst läuft daneben,
// weil er sich viel öfter ändert als die Anzeige.

import { useEffect, useState } from 'react';
import type { Nebennachricht, Sitzung } from '../kern/sitzung';
import { MIKROFON_MELDUNG, starteMikrofon, type MikrofonFehler } from './mikrofon';

export interface Zeile {
  id: number;
  /** null, solange noch erkannt wird. */
  sprecher: 'arzt' | 'patient' | null;
  von: string | null;
  nach: string | null;
  /** Was gehört wurde, in der Sprache des Sprechers. */
  original: string | null;
  uebersetzung: string | null;
  stand: 'erkennt' | 'uebersetzt' | 'fertig' | 'fehler';
}

export interface Gespraech {
  /** false, wenn der Server keinen Dolmetscher anbietet (abgeschaltet, alte Fassung, Demo). */
  verfuegbar: boolean;
  zeilen: Zeile[];
  /** Ein Mikrofon dieses Raums ist an. */
  hoert: boolean;
  /** Gerade spricht jemand. */
  spricht: boolean;
  /** Meldung des Servers, z. B. Spracherkennung nicht erreichbar. */
  fehler: string | null;
}

const LEER: Gespraech = { verfuegbar: false, zeilen: [], hoert: false, spricht: false, fehler: null };

/** Das Gespräch dieses Raums, laufend aktualisiert. */
export function useGespraech(sitzung: Sitzung): Gespraech {
  const [gespraech, setGespraech] = useState<Gespraech>(LEER);

  useEffect(
    () =>
      sitzung.beiNachricht((n: Nebennachricht) => {
        setGespraech((alt) => {
          switch (n.t) {
            case 'sprache-stand':
              return {
                verfuegbar: n.verfuegbar === true,
                zeilen: (n.zeilen as Zeile[]) ?? [],
                hoert: n.hoert === true,
                spricht: false,
                fehler: (n.fehler as string | null) ?? null,
              };
            case 'sprache-zeile': {
              const zeile = n.zeile as Zeile;
              const da = alt.zeilen.some((z) => z.id === zeile.id);
              return {
                ...alt,
                zeilen: da
                  ? alt.zeilen.map((z) => (z.id === zeile.id ? zeile : z))
                  : [...alt.zeilen, zeile],
              };
            }
            case 'sprache-weg':
              return { ...alt, zeilen: alt.zeilen.filter((z) => z.id !== n.id) };
            case 'sprache-aktiv':
              return { ...alt, spricht: n.spricht === true };
            case 'sprache-hoert':
              return { ...alt, hoert: n.hoert === true, spricht: false };
            case 'sprache-fehler':
              return { ...alt, fehler: (n.text as string | null) ?? null };
            default:
              return alt;
          }
        });
      }),
    [sitzung],
  );

  return gespraech;
}

export type MikrofonLage =
  | { art: 'aus' }
  | { art: 'startet' }
  | { art: 'an' }
  /** Ein anderes Steuerfenster dieses Raums nimmt schon auf. */
  | { art: 'besetzt' }
  | { art: 'fehler'; text: string };

/**
 * Arztfenster: nimmt auf, solange `an` gilt, und schickt den Ton an den Server.
 * `patient` ist die Sprache des Patienten; bei Deutsch gibt es nichts zu übersetzen.
 */
export function useMikrofon(sitzung: Sitzung, an: boolean, patient: string, verbunden: boolean): MikrofonLage {
  const [lage, setLage] = useState<MikrofonLage>({ art: 'aus' });

  useEffect(() => {
    if (!an || !verbunden || patient === 'de') {
      setLage({ art: 'aus' });
      return;
    }
    let abgebrochen = false;
    let beende: (() => void) | null = null;
    setLage({ art: 'startet' });

    const abmelden = sitzung.beiNachricht((n) => {
      if (n.t === 'sprache-besetzt') {
        beende?.();
        beende = null;
        setLage({ art: 'besetzt' });
      }
    });

    starteMikrofon((pcm) => sitzung.sende(pcm))
      .then((stopp) => {
        if (abgebrochen) {
          stopp();
          return;
        }
        beende = stopp;
        sitzung.sende({ t: 'sprache-mikro', an: true, patient });
        setLage({ art: 'an' });
      })
      .catch((fehler: MikrofonFehler) => {
        if (!abgebrochen) {
          setLage({ art: 'fehler', text: MIKROFON_MELDUNG[fehler] ?? MIKROFON_MELDUNG.unbekannt });
        }
      });

    return () => {
      abgebrochen = true;
      abmelden();
      beende?.();
      sitzung.sende({ t: 'sprache-mikro', an: false });
    };
  }, [sitzung, an, patient, verbunden]);

  return lage;
}
