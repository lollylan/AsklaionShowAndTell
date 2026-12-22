import { useLayoutEffect, type RefObject } from 'react';

/** Kleiner wird die Schrift nie, auch wenn der Text dann nicht ganz passt. */
const KLEINSTE = 0.6;
const SCHRITT = 0.02;

/**
 * Hält den Text eines Blatts über dem Weg durch die Seiten: Passt er nicht in die Höhe, werden
 * Sätze und Warnhinweis gerade so weit verkleinert, bis alles zu sehen ist. Gemessen wird auch,
 * wenn sich der Text ändert (Übersetzungen sind oft länger als das Deutsche) und wenn die
 * Schriften geladen sind.
 */
export function usePassung(blatt: RefObject<HTMLElement>, schluessel: string) {
  useLayoutEffect(() => {
    const wurzel = blatt.current;
    const text = wurzel?.querySelector<HTMLElement>('.aufkblatt__text');
    const seite = text?.querySelector<HTMLElement>('.aufkblatt__seite');
    const weg = wurzel?.querySelector<HTMLElement>('.aufkweg');
    if (!wurzel || !text || !seite || !weg) return;

    const passeAn = () => {
      const rand = getComputedStyle(wurzel);
      const platz =
        wurzel.clientHeight -
        parseFloat(rand.paddingTop) -
        parseFloat(rand.paddingBottom) -
        parseFloat(getComputedStyle(weg).marginTop) -
        weg.offsetHeight;
      if (platz <= 0) return;
      let mass = 1;
      seite.style.setProperty('zoom', '1');
      while (text.offsetHeight > platz && mass > KLEINSTE) {
        mass -= SCHRITT;
        seite.style.setProperty('zoom', mass.toFixed(2));
      }
    };

    passeAn();
    let aktiv = true;
    void document.fonts?.ready.then(() => aktiv && passeAn());
    const waechter = new MutationObserver(passeAn);
    for (const teil of [text, weg])
      waechter.observe(teil, { characterData: true, childList: true, subtree: true });
    return () => {
      aktiv = false;
      waechter.disconnect();
    };
  }, [blatt, schluessel]);
}
