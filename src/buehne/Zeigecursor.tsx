import './zeigecursor.css';
import { useLayoutEffect, useRef, useState } from 'react';
import { MousePointer2 } from 'lucide-react';

/**
 * Stelle, auf die der Roboter beim Vortragen zeigt (roboter/vortraege, Cursor auf der Bühne).
 * Genau eines der Felder ist gesetzt:
 *  - satz:     ein Satz der Seite (ab 1)
 *  - bild:     ein Punkt der Zeichnung (SVG-Koordinaten 0 bis 720)
 *  - aufnahme: eine Aufnahme der Bildseite (ab 1)
 *  - warnung:  der Hinweis auf der letzten Seite
 *  - therapie: eine Behandlung der Seite „Was hilft?“ (Orthopädie, ab 1 in der gezeigten Reihenfolge)
 *  - uebung:   eine Übung (Orthopädie, ab 1) bzw. die Figur der einzeln gezeigten Übung
 *  - modell:   das 3D-Modell (Orthopädie)
 *  - klick:    die markierte Klickstelle im Bildschirmfoto der Website (Praxisabläufe)
 *  - blick:    Er schaut nur hin, ohne Cursor.
 */
export interface Zeigestelle {
  satz?: number;
  bild?: [number, number];
  aufnahme?: number;
  warnung?: boolean;
  therapie?: number;
  uebung?: number;
  modell?: boolean;
  klick?: boolean;
  blick?: boolean;
}

type Art = Exclude<keyof Zeigestelle, 'blick'>;

/**
 * Wo eine Zeigestelle im Blatt zu finden ist: CSS-Auswahl, bei gezählten Stellen aus der Nummer
 * gebildet oder (`alle`) als so vieltes der passenden Elemente.
 */
export type Zeigeorte = Partial<Record<Art, string | ((nr: number) => string) | { alle: string }>>;

/** Wohin im gefundenen Element der Cursor zeigt. */
const ANKER: Record<Art, 'anfang' | 'links' | 'mitte' | 'punkt'> = {
  satz: 'anfang',
  therapie: 'anfang',
  warnung: 'links',
  aufnahme: 'mitte',
  uebung: 'mitte',
  modell: 'mitte',
  klick: 'mitte',
  bild: 'punkt',
};

/**
 * Wo der Cursor des Roboters steht, in Pixeln des Blatts (Bühne 1920 × 1080) – oder null, wenn
 * er auf nichts zeigt. Gemessen wird am fertigen Blatt, damit der Cursor auch bei umbrochenen
 * Sätzen und verschieden hohen Seiten an der richtigen Stelle landet. `schluessel` wechselt mit
 * der Seite: Dann wird neu gemessen.
 */
export function useZeigecursor<E extends HTMLElement>(
  zeige: Zeigestelle | null,
  schluessel: string,
  orte: Zeigeorte,
) {
  const blatt = useRef<E>(null);
  const [ort, setOrt] = useState<{ x: number; y: number } | null>(null);
  const stelle = JSON.stringify(zeige);
  const wo = useRef(orte);
  wo.current = orte;

  useLayoutEffect(() => {
    const wurzel = blatt.current;
    const ziel: Zeigestelle | null = JSON.parse(stelle);
    const art = ziel && (Object.keys(ANKER) as Art[]).find((a) => ziel[a]);
    if (!wurzel || !ziel || !art) {
      setOrt(null);
      return;
    }
    const messen = () => {
      const rahmen = wurzel.getBoundingClientRect();
      if (rahmen.width === 0) return;
      // Die Bühne ist als Ganzes skaliert: zurück in ihre eigenen Pixel rechnen.
      const mass = wurzel.offsetWidth / rahmen.width;
      const wert = ziel[art];
      const wahl = wo.current[art];
      const nr = typeof wert === 'number' ? wert : 1;
      const element = !wahl
        ? null
        : typeof wahl === 'object'
          ? wurzel.querySelectorAll(wahl.alle)[nr - 1]
          : wurzel.querySelector(typeof wahl === 'function' ? wahl(nr) : wahl);
      const r = element?.getBoundingClientRect();
      if (!r || r.width === 0) {
        setOrt(null);
        return;
      }
      const anker = ANKER[art];
      let x = r.left + r.width / 2;
      let y = r.top + r.height / 2;
      if (anker === 'anfang') {
        x = r.left + 8 / mass;
        y = r.top + 22 / mass;
      } else if (anker === 'links') {
        x = r.left + 40 / mass;
      } else if (anker === 'punkt' && Array.isArray(wert)) {
        x = r.left + (wert[0] / 720) * r.width;
        y = r.top + (wert[1] / 720) * r.height;
      }
      setOrt({ x: (x - rahmen.left) * mass, y: (y - rahmen.top) * mass });
    };
    messen();
    // Nach dem Umblättern gleiten Sätze und Bilder erst an ihren Platz.
    const spaeter = [400, 1100].map((ms) => window.setTimeout(messen, ms));
    return () => spaeter.forEach((t) => window.clearTimeout(t));
  }, [stelle, schluessel]);

  return { blatt, ort };
}

/** Der Cursor selbst; gehört in das Element, an dem `blatt` hängt (das muss `position` haben). */
export function Zeigecursor({ ort }: { ort: { x: number; y: number } | null }) {
  if (!ort) return null;
  return (
    <span className="zeigecursor" style={{ left: ort.x, top: ort.y }} aria-hidden="true">
      <MousePointer2 size={62} strokeWidth={1.5} />
    </span>
  );
}
