import { Gauge } from 'lucide-react';
import { definiereModul } from '../../kern/typen';
import { Vorgabe } from './Vorgabe';
import { Steuerung } from './Steuerung';
import { Buehne } from './Buehne';
import { Handzettel } from './Handzettel';
import { MESSGROESSEN, findeMessgroesse, ordneEin, werteText } from './daten';
import { verpacke } from './paket';
import { ZUSATZWERTE, findeZusatz, zusatzZustand } from './zusatz';

export interface WerteZustand {
  /** Messgröße, die der Patient gerade sieht – oder null für die Startseite. */
  groesse: string | null;
  /** Eingetippte Werte je Messgröße, als Text wie getippt („7,2“), je Teilwert einer. */
  eingaben: Record<string, string[]>;
  /** Gewähltes persönliches Ziel je Messgröße (id aus `ziele`). */
  ziel: Record<string, string | null>;
  /** Zustand der Zusatzwerte (z. B. Eisenwerte) je id, siehe zusatz.ts. */
  zusatz: Record<string, object>;
}

export default definiereModul<WerteZustand>({
  id: 'werte',
  titel: 'Werte einordnen',
  beschreibung: `Einen Messwert des Patienten auf einer Skala zeigen: Blutdruck, Cholesterin, Zucker, Niere, Gewicht, Schilddrüse${ZUSATZWERTE.map((w) => `, ${w.name}`).join('')} – mit persönlichem Ziel.`,
  symbol: Gauge,
  reihenfolge: 45,
  startZustand: { groesse: null, eingaben: {}, ziel: {}, zusatz: {} },
  Steuerung,
  Buehne,
  verzeichnis: {
    art: 'Messwert',
    eintraege: [...MESSGROESSEN, ...ZUSATZWERTE].map((m) => ({
      id: m.id,
      titel: m.name,
      zusatz: m.zusatz,
      begriffe: `wert skala einordnen ${m.begriffe}`,
    })),
    aktuell: verpacke,
    oeffne: (id, alt) => ({ ...alt, groesse: id }),
    Handzettel,
    Vorgabe,
    vorgabeText: (id, zustand) => {
      const zusatzwert = findeZusatz(id);
      if (zusatzwert) return zusatzwert.vorgabeText?.(zusatzZustand(zustand, zusatzwert)) ?? null;
      const groesse = findeMessgroesse(id);
      if (!groesse) return null;
      const lage = ordneEin(groesse, zustand.eingaben[id], zustand.ziel[id]);
      const teile = [
        lage.vollstaendig ? `${werteText(groesse, lage.werte)} ${groesse.einheit}` : null,
        lage.ziel ? `Ziel ${lage.ziel.text}` : null,
      ].filter(Boolean);
      return teile.length > 0 ? teile.join(', ') : null;
    },
  },
});
