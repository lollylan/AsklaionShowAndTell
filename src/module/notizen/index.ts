import { NotebookPen } from 'lucide-react';
import { definiereModul } from '../../kern/typen';
import { Steuerung, Vorgabe } from './Steuerung';
import { Buehne } from './Buehne';
import { Handzettel } from './Handzettel';
import {
  medikationKurz,
  verpackeFreitext,
  verpackeMedikation,
  type Ansicht,
  type FreitextZustand,
  type MedikationZustand,
} from './daten';

export interface NotizenZustand {
  /** Was der Patient sieht – oder null für die Startseite. */
  ansicht: Ansicht | null;
  freitext: FreitextZustand;
  medikation: MedikationZustand;
}

export default definiereModul<NotizenZustand>({
  id: 'notizen',
  titel: 'Freitext und Medikation',
  beschreibung:
    'Eigenen Text zeigen – ein Stichwort oder ein Absatz aus dem Arztbrief – und Medikamente neu ansetzen, ändern oder absetzen wie im Medikationsplan.',
  symbol: NotebookPen,
  reihenfolge: 42,
  startZustand: {
    ansicht: null,
    freitext: { titel: '', text: '', ohneKodes: true },
    medikation: { zeilen: [] },
  },
  Steuerung,
  Buehne,
  verzeichnis: {
    art: 'Eigene Eingabe',
    eintraege: [
      {
        id: 'freitext',
        titel: 'Freitext',
        zusatz: 'Stichwort oder Text zeigen',
        begriffe: 'text notiz eingeben tippen arztbrief diagnose schreiben zeigen stichwort',
      },
      {
        id: 'medikation',
        titel: 'Medikationsänderung',
        zusatz: 'neu, geändert, abgesetzt',
        begriffe:
          'medikationsplan bmp plan medikamente tabletten absetzen ansetzen ändern dosis einnahme',
      },
    ],
    aktuell: (z) => {
      if (z.ansicht === 'freitext') {
        const paket = verpackeFreitext(z.freitext);
        return paket ? `freitext@${paket}` : 'freitext';
      }
      if (z.ansicht === 'medikation') {
        const paket = verpackeMedikation(z.medikation);
        return paket ? `medikation@${paket}` : 'medikation';
      }
      return null;
    },
    oeffne: (id, alt) => ({ ...alt, ansicht: id === 'medikation' ? 'medikation' : 'freitext' }),
    Vorgabe,
    vorgabeText: (id, z) => {
      if (id === 'medikation') return medikationKurz(z.medikation);
      const text = (z.freitext.titel || z.freitext.text).trim().replace(/\s+/g, ' ');
      return text ? (text.length > 50 ? `${text.slice(0, 48)}…` : text) : null;
    },
    Handzettel,
  },
});
