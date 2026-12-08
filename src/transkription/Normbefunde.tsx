// Normalbefunde zum Anklicken (aus dem Medical Scribe Asklaion): Ein Klick auf ein Organ setzt
// dessen unauffälligen Untersuchungsbefund als Zeile in „Kontext und Notizen“, ein zweiter nimmt
// sie wieder heraus. Die Zeile steht sichtbar im Notizfeld, lässt sich dort ändern und geht mit
// den Notizen an das Sprachmodell – der Server braucht dafür nichts Eigenes.

import { useState, type ReactNode } from 'react';
import { Bean, Brain, Ear, Heart, Smile } from 'lucide-react';

interface Normbefund {
  id: string;
  name: string;
  /** Die Zeile, wie sie in den Notizen und später im Befund steht. */
  text: string;
  bild: ReactNode;
}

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

export const NORMBEFUNDE: Normbefund[] = [
  {
    id: 'herz',
    name: 'Herz',
    text: 'Cor: Herztöne rein und rhythmisch, keine pathologischen Herzgeräusche.',
    bild: <Heart {...fertig} />,
  },
  {
    id: 'lunge',
    name: 'Lunge',
    text: 'Pulmo: frei, vesikuläres Atemgeräusch beidseits, keine pathologischen Rasselgeräusche.',
    bild: (
      <Bild>
        <path d="M12 3.5v8" />
        <path d="M12 11.5l-2.5 2M12 11.5l2.5 2" />
        <path d="M9.5 8.5C6.5 9 4 13 4 17.5c0 1.9 1 3 2.6 3 1.8 0 2.9-1 2.9-3z" />
        <path d="M14.5 8.5c3 .5 5.5 4.5 5.5 9 0 1.9-1 3-2.6 3-1.8 0-2.9-1-2.9-3z" />
      </Bild>
    ),
  },
  {
    id: 'abdomen',
    name: 'Abdomen',
    text: 'Abdomen: weich, kein Druckschmerz, keine Abwehrspannung, keine Resistenzen.',
    bild: (
      <Bild>
        <path d="M7 3c0 3.5 1.2 5 1.2 9S7 17.5 7 21" />
        <path d="M17 3c0 3.5-1.2 5-1.2 9s1.2 5.5 1.2 9" />
        <circle cx="12" cy="14.5" r="1.1" />
      </Bild>
    ),
  },
  {
    id: 'rachen',
    name: 'Rachen',
    text: 'Rachen: reizlos, Schleimhäute feucht und rosig, Tonsillen unauffällig.',
    bild: (
      <Bild>
        <ellipse cx="12" cy="12" rx="8.5" ry="7" />
        <path d="M12 5v3.6" />
        <path d="M7 16c1.6-2.2 8.4-2.2 10 0" />
      </Bild>
    ),
  },
  {
    id: 'ohren',
    name: 'Ohren',
    text: 'Ohren: Gehörgänge frei, Trommelfelle beidseits intakt und reizlos, Lichtreflex erhalten.',
    bild: <Ear {...fertig} />,
  },
  {
    id: 'wirbelsaeule',
    name: 'Wirbelsäule',
    text: 'Wirbelsäule: im Lot, kein Klopf- oder Druckschmerz.',
    bild: (
      <Bild>
        <rect x="8" y="2.5" width="7" height="3.4" rx="1.2" />
        <rect x="9" y="7.6" width="7" height="3.4" rx="1.2" />
        <rect x="9" y="12.7" width="7" height="3.4" rx="1.2" />
        <rect x="8" y="17.8" width="7" height="3.4" rx="1.2" />
      </Bild>
    ),
  },
  {
    id: 'niere',
    name: 'Nieren',
    text: 'Nierenlager: beidseits nicht klopfschmerzhaft.',
    bild: <Bean {...fertig} />,
  },
  {
    id: 'lymphknoten',
    name: 'Lymphknoten',
    text: 'Lymphknoten: zervikal und axillär nicht vergrößert tastbar.',
    bild: (
      <Bild>
        <circle cx="6" cy="6" r="2.6" />
        <circle cx="17.5" cy="10" r="2.6" />
        <circle cx="9" cy="18" r="2.6" />
        <path d="M8.5 6.9l6.5 2.2M15.7 11.9l-4.9 4.3" />
      </Bild>
    ),
  },
  {
    id: 'beine',
    name: 'Beine',
    text: 'Beine: keine Ödeme, periphere Pulse beidseits tastbar.',
    bild: (
      <Bild>
        <path d="M9 3v9l-1 5.3c-.3 1.6.6 2.7 2.1 2.7h7.1c1 0 1.6-.6 1.6-1.4 0-1-.8-1.7-2-2L14 16V3" />
      </Bild>
    ),
  },
  {
    id: 'neuro',
    name: 'Neurologie',
    text: 'Neuro: orientierend unauffällig, Pupillen isokor, Stand und Gang sicher.',
    bild: <Brain {...fertig} />,
  },
  {
    id: 'haut',
    name: 'Haut',
    text: 'Haut: warm, rosig, Turgor normal.',
    bild: (
      <Bild>
        <path d="M3 8.5c3-2 6 2 9 0s6-2 9 0" />
        <path d="M8 7.2V3.5M16 7.2V3.5" />
        <path d="M3 14h18" strokeDasharray="0.1 3.4" />
        <path d="M3 19.5h18" />
      </Bild>
    ),
  },
  {
    id: 'schilddruese',
    name: 'Schilddrüse',
    text: 'Schilddrüse: nicht vergrößert, schluckverschieblich, keine Knoten tastbar.',
    bild: (
      <Bild>
        <ellipse cx="7.3" cy="12" rx="3.2" ry="6.8" transform="rotate(-12 7.3 12)" />
        <ellipse cx="16.7" cy="12" rx="3.2" ry="6.8" transform="rotate(12 16.7 12)" />
        <path d="M10.4 14.5h3.2" />
      </Bild>
    ),
  },
  {
    id: 'psyche',
    name: 'Psyche und Allgemeinzustand',
    text: 'Psyche/AZ: wach, zu allen Qualitäten orientiert, Allgemeinzustand gut.',
    bild: <Smile {...fertig} />,
  },
];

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
  notiz,
  setze,
  gesperrt,
}: {
  notiz: string;
  /** Bekommt die Änderung als Funktion, damit schnelle Klicke hintereinander alle zählen. */
  setze: (aendere: (notiz: string) => string) => void;
  gesperrt: boolean;
}) {
  /** Das Organ unter dem Zeiger: Sein Befund steht zum Nachlesen unter der Reihe. */
  const [gezeigt, setGezeigt] = useState<Normbefund | null>(null);

  return (
    <div className="normbefunde" role="group" aria-label="Normalbefunde" onMouseLeave={() => setGezeigt(null)}>
      <span className="normbefunde__titel">Normalbefunde</span>
      <div className="normbefunde__reihe">
        {NORMBEFUNDE.map((befund) => (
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
            {befund.bild}
          </button>
        ))}
      </div>
      <p className="normbefunde__text" aria-hidden="true">
        {gezeigt ? (
          <>
            <b>{gezeigt.name}</b> {gezeigt.text}
          </>
        ) : (
          'Organ anklicken: Der unauffällige Befund kommt in die Notizen, ein zweiter Klick nimmt ihn heraus.'
        )}
      </p>
    </div>
  );
}
