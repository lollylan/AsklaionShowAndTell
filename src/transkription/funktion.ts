import { FileAudio } from 'lucide-react';

/**
 * Der Transkriptionsassistent als Zusatzfunktion (src/kern/register.ts): je Rechner unter
 * „Einstellungen“ zuschaltbar. Eigene Datei ohne weitere Abhängigkeiten, weil das Register
 * sie schon beim Laden braucht.
 */
export const TRANSKRIPTION = {
  id: 'transkription',
  titel: 'Transkriptionsassistent',
  beschreibung:
    'Schreibt das Gespräch mit und macht daraus die Dokumentation für das Praxisprogramm. Start, Pause und Beenden stehen dann immer oben rechts.',
  symbol: FileAudio,
  zuschaltbar: {
    vorgabe: false,
    hinweis:
      'Braucht auf dem Server die Spracherkennung und ein Sprachmodell (Ollama). Ton und Text bleiben im Praxisnetz und nur im Arbeitsspeicher.',
  },
};
