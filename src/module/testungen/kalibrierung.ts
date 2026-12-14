// Die Größe des Patientenbildschirms wird einmal je Gerät gemessen und im Browser gemerkt. Die
// Steuerung trägt sie bei jedem Test in den Sitzungszustand ein; im Tablet-Modus (keine Steuerung)
// liest die Bühne sie selbst.

const SCHLUESSEL = 'testungen.pxProMm';

export function liesPxProMm(): number | null {
  try {
    const wert = Number(localStorage.getItem(SCHLUESSEL));
    return Number.isFinite(wert) && wert > 0.5 && wert < 30 ? wert : null;
  } catch {
    return null;
  }
}

export function merkePxProMm(wert: number | null) {
  try {
    if (wert === null) localStorage.removeItem(SCHLUESSEL);
    else localStorage.setItem(SCHLUESSEL, String(wert));
  } catch {
    // Ohne Speicher muss beim nächsten Mal neu gemessen werden.
  }
}
