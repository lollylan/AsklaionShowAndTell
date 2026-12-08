// Normalbefunde zum Anklicken (aus dem Medical Scribe Asklaion): Unter der Steuerung steht je
// Organ ein kleines Bild. Ein Klick setzt dessen unauffälligen Befund als Zeile in „Kontext und
// Notizen“ (das Bild wird grün), ein zweiter nimmt sie wieder heraus. Die Zeile steht sichtbar im
// Notizfeld, lässt sich dort ändern und geht mit den Notizen an das Sprachmodell.
//
// Welche Organe es gibt und was sie sagen, pflegt die Praxis in den Einstellungen
// (NormbefundEditor.tsx); gespeichert wird am Server (server/transkription.mjs).

import { useState, type ReactNode } from 'react';
import {
  Activity,
  Baby,
  Bean,
  Bone,
  Brain,
  Droplet,
  Ear,
  Eye,
  Footprints,
  Hand,
  Heart,
  PersonStanding,
  Smile,
  Stethoscope,
  Thermometer,
  Weight,
  Wind,
} from 'lucide-react';
import type { Normbefund } from './transkription';

/** Eigene Zeichnung im Strich der übrigen Symbole (24er Raster, runde Enden). */
function Bild({ children }: { children: ReactNode }) {
  return (
    <svg
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const fertig = { size: 22, strokeWidth: 1.75, 'aria-hidden': true } as const;

/** Die Zeichnungen, aus denen die Praxis je Befund eine wählt. */
export const BILDER: Record<string, { name: string; bild: ReactNode }> = {
  herz: { name: 'Herz', bild: <Heart {...fertig} /> },
  lunge: {
    name: 'Lunge',
    bild: (
      <Bild>
        <path d="M12 3.5v8" />
        <path d="M12 11.5l-2.5 2M12 11.5l2.5 2" />
        <path d="M9.5 8.5C6.5 9 4 13 4 17.5c0 1.9 1 3 2.6 3 1.8 0 2.9-1 2.9-3z" />
        <path d="M14.5 8.5c3 .5 5.5 4.5 5.5 9 0 1.9-1 3-2.6 3-1.8 0-2.9-1-2.9-3z" />
      </Bild>
    ),
  },
  abdomen: {
    name: 'Bauch',
    bild: (
      <Bild>
        <path d="M7 3c0 3.5 1.2 5 1.2 9S7 17.5 7 21" />
        <path d="M17 3c0 3.5-1.2 5-1.2 9s1.2 5.5 1.2 9" />
        <circle cx="12" cy="14.5" r="1.1" />
      </Bild>
    ),
  },
  rachen: {
    name: 'Rachen',
    bild: (
      <Bild>
        <ellipse cx="12" cy="12" rx="8.5" ry="7" />
        <path d="M12 5v3.6" />
        <path d="M7 16c1.6-2.2 8.4-2.2 10 0" />
      </Bild>
    ),
  },
  wirbelsaeule: {
    name: 'Wirbelsäule',
    bild: (
      <Bild>
        <rect x="8" y="2.5" width="7" height="3.4" rx="1.2" />
        <rect x="9" y="7.6" width="7" height="3.4" rx="1.2" />
        <rect x="9" y="12.7" width="7" height="3.4" rx="1.2" />
        <rect x="8" y="17.8" width="7" height="3.4" rx="1.2" />
      </Bild>
    ),
  },
  lymphknoten: {
    name: 'Lymphknoten',
    bild: (
      <Bild>
        <circle cx="6" cy="6" r="2.6" />
        <circle cx="17.5" cy="10" r="2.6" />
        <circle cx="9" cy="18" r="2.6" />
        <path d="M8.5 6.9l6.5 2.2M15.7 11.9l-4.9 4.3" />
      </Bild>
    ),
  },
  bein: {
    name: 'Bein',
    bild: (
      <Bild>
        <path d="M9 3v9l-1 5.3c-.3 1.6.6 2.7 2.1 2.7h7.1c1 0 1.6-.6 1.6-1.4 0-1-.8-1.7-2-2L14 16V3" />
      </Bild>
    ),
  },
  haut: {
    name: 'Haut',
    bild: (
      <Bild>
        <path d="M3 8.5c3-2 6 2 9 0s6-2 9 0" />
        <path d="M8 7.2V3.5M16 7.2V3.5" />
        <path d="M3 14h18" strokeDasharray="0.1 3.4" />
        <path d="M3 19.5h18" />
      </Bild>
    ),
  },
  schilddruese: {
    name: 'Schilddrüse',
    bild: (
      <Bild>
        <ellipse cx="7.3" cy="12" rx="3.2" ry="6.8" transform="rotate(-12 7.3 12)" />
        <ellipse cx="16.7" cy="12" rx="3.2" ry="6.8" transform="rotate(12 16.7 12)" />
        <path d="M10.4 14.5h3.2" />
      </Bild>
    ),
  },
  ohr: { name: 'Ohr', bild: <Ear {...fertig} /> },
  niere: { name: 'Niere', bild: <Bean {...fertig} /> },
  gehirn: { name: 'Gehirn', bild: <Brain {...fertig} /> },
  gesicht: { name: 'Gesicht', bild: <Smile {...fertig} /> },
  auge: { name: 'Auge', bild: <Eye {...fertig} /> },
  hand: { name: 'Hand', bild: <Hand {...fertig} /> },
  knochen: { name: 'Knochen', bild: <Bone {...fertig} /> },
  puls: { name: 'Puls', bild: <Activity {...fertig} /> },
  stethoskop: { name: 'Stethoskop', bild: <Stethoscope {...fertig} /> },
  thermometer: { name: 'Thermometer', bild: <Thermometer {...fertig} /> },
  tropfen: { name: 'Tropfen', bild: <Droplet {...fertig} /> },
  fuesse: { name: 'Füße', bild: <Footprints {...fertig} /> },
  gestalt: { name: 'Gestalt', bild: <PersonStanding {...fertig} /> },
  kind: { name: 'Kind', bild: <Baby {...fertig} /> },
  gewicht: { name: 'Gewicht', bild: <Weight {...fertig} /> },
  atem: { name: 'Atem', bild: <Wind {...fertig} /> },
};

/** Unbekannter Schlüssel (ältere Datei, von Hand geändert): das Stethoskop. */
export const bildVon = (schluessel: string) => (BILDER[schluessel] ?? BILDER.stethoskop).bild;

const zeilen = (notiz: string) => notiz.split('\n');
const steht = (notiz: string, text: string) => zeilen(notiz).some((z) => z.trim() === text);

/** Die Notizen mit oder ohne diese Befundzeile. */
function schalte(notiz: string, text: string): string {
  if (steht(notiz, text)) {
    return zeilen(notiz)
      .filter((z) => z.trim() !== text)
      .join('\n');
  }
  const bisher = notiz.replace(/\s+$/, '');
  return bisher ? `${bisher}\n${text}` : text;
}

export function Normbefunde({
  befunde,
  notiz,
  setze,
  gesperrt,
}: {
  befunde: Normbefund[];
  notiz: string;
  /** Bekommt die Änderung als Funktion, damit schnelle Klicke hintereinander alle zählen. */
  setze: (aendere: (notiz: string) => string) => void;
  gesperrt: boolean;
}) {
  /** Das Organ unter dem Zeiger: Sein Befund steht zum Nachlesen unter der Reihe. */
  const [gezeigt, setGezeigt] = useState<Normbefund | null>(null);
  if (!befunde.length) return null;

  return (
    <div className="normbefunde" role="group" aria-label="Normalbefunde" onMouseLeave={() => setGezeigt(null)}>
      {befunde.map((befund) => (
        <button
          key={befund.id}
          type="button"
          className="normbefunde__organ"
          aria-pressed={steht(notiz, befund.text)}
          aria-label={`${befund.name} unauffällig: ${befund.text}`}
          disabled={gesperrt}
          onClick={() => setze((alt) => schalte(alt, befund.text))}
          onMouseEnter={() => setGezeigt(befund)}
          onFocus={() => setGezeigt(befund)}
          onBlur={() => setGezeigt(null)}
        >
          {bildVon(befund.bild)}
        </button>
      ))}
      {gezeigt && (
        <p className="normbefunde__text" aria-hidden="true">
          {!gezeigt.text.startsWith(gezeigt.name) && <b>{gezeigt.name}</b>}
          {gezeigt.text}
        </p>
      )}
    </div>
  );
}
