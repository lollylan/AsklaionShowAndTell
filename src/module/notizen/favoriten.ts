// Medikamentenfavoriten: häufig verordnete Medikamente mit fertiger Dosierung, nach Gruppen
// („Grippaler Infekt“, „Harnwegsinfekt“ …). In der Medikationsänderung setzt ein Haken das
// Medikament als „Neu ansetzen“ in den Plan. Gepflegt werden sie unter Einstellungen →
// Medikamentenfavoriten; gespeichert auf dem Server (medikamente-favoriten.json, server/
// favoriten.mjs) und damit für alle Zimmer gleich. Ohne eigene Liste gilt VORGABE_FAVORITEN.
// Der Browser merkt sich die zuletzt vom Server gelieferte Liste, damit auch der Tablet-Modus
// (ohne Serververbindung) die Favoriten der Praxis kennt.

import { useSyncExternalStore } from 'react';
import type { Nebennachricht, Sitzung } from '../../kern/sitzung';
import { neueZeile, type Dosis, type MedZeile } from './daten';

export interface Favorit {
  id: string;
  name: string;
  staerke: string;
  einheit: string;
  dosis: Dosis;
  grund: string;
  hinweis: string;
}

export interface FavoritenGruppe {
  id: string;
  titel: string;
  medikamente: Favorit[];
}

export const HOECHSTENS_GRUPPEN = 30;
export const HOECHSTENS_JE_GRUPPE = 40;

/** Kurzschreibweise für die Vorgabe: Schema „1-1-1“ oder „0-0-0-1“, sonst freier Text. */
function fav(
  id: string,
  name: string,
  staerke: string,
  einheit: string,
  dosis: string,
  grund = '',
  hinweis = '',
): Favorit {
  const teile = dosis.split('-');
  const schema = /^[\d,./½ ]+(-[\d,./½ ]+){2,3}$/.test(dosis);
  return {
    id,
    name,
    staerke,
    einheit,
    dosis: schema
      ? { schema: [teile[0] ?? '', teile[1] ?? '', teile[2] ?? '', teile[3] ?? ''], frei: '' }
      : { schema: ['', '', '', ''], frei: dosis },
    grund,
    hinweis,
  };
}

export const VORGABE_FAVORITEN: FavoritenGruppe[] = [
  {
    id: 'grippaler-infekt',
    titel: 'Grippaler Infekt',
    medikamente: [
      fav('ibuprofen-600', 'Ibuprofen', '600 mg', 'Tablette', 'bis 4× täglich bei Bedarf', 'Schmerzen und Fieber'),
      fav('paracetamol-500', 'Paracetamol', '500 mg', 'Tablette', 'bis 4× täglich bei Bedarf', 'Schmerzen und Fieber'),
      fav('soledum-forte', 'Soledum forte', '200 mg', 'Kapsel', '1-1-1', 'Schleim lösen'),
      fav('ambroxol-30', 'Ambroxol', '30 mg', 'Tablette', '1-1-1', 'Schleim lösen'),
      fav('acc-600', 'ACC', '600 mg', 'Brausetablette', '1-0-0', 'Schleim lösen'),
      fav('sinupret-forte', 'Sinupret forte', '', 'Dragee', '1-1-0', 'Nasennebenhöhlen'),
      fav('hedelix', 'Hedelix Hustensaft', '', 'ml', '5-5-5', 'Husten mit Schleim'),
      fav('phytohustil', 'Phytohustil Hustenreizstiller Sirup', '', 'ml', '10-10-10', 'Reizhusten'),
      fav('capval', 'Capval Dragees', '25 mg', 'Dragee', '0-0-0-1', 'Reizhusten in der Nacht'),
      fav('paracodin-tabletten', 'Paracodin Tabletten', '10 mg', 'Tablette', '0-0-1', 'Reizhusten'),
      fav('paracodin-tropfen', 'Paracodin Tropfen', '', 'Tropfen', '0-0-32', 'Reizhusten'),
    ],
  },
  {
    id: 'harnwegsinfekt',
    titel: 'Harnwegsinfekt',
    medikamente: [
      fav(
        'fosfomycin-3g',
        'Fosfomycin',
        '3 g',
        'Beutel',
        '0-0-0-1',
        'Harnwegsinfekt',
        'Einmalig. Danach möglichst 6 Stunden kein Wasser lassen.',
      ),
      fav('nitrofurantoin-100', 'Nitrofurantoin', '100 mg', 'Kapsel', '1-0-1', 'Harnwegsinfekt', 'Für 5 Tage.'),
      fav('pivmecillinam-400', 'Pivmecillinam', '400 mg', 'Tablette', '1-1-1', 'Harnwegsinfekt', 'Für 3 Tage.'),
    ],
  },
  {
    id: 'antibiotika',
    titel: 'Antibiotika',
    medikamente: [
      fav('amoxicillin-1000', 'Amoxicillin', '1000 mg', 'Tablette', '1-0-1', 'Antibiotikum'),
      fav('penicillin-v', 'Penicillin V', '1 Mio. I.E.', 'Tablette', '1-1-1', 'Antibiotikum'),
      fav('amoxiclav', 'Amoxicillin/Clavulansäure', '875/125 mg', 'Tablette', '1-0-1', 'Antibiotikum'),
    ],
  },
];

/** Zeile für die Medikationsänderung: „Neu ansetzen“, mit dem Favoriten verknüpft. */
export function zeileAusFavorit(f: Favorit): MedZeile {
  return {
    ...neueZeile('neu'),
    favorit: f.id,
    name: f.name,
    staerke: f.staerke,
    einheit: f.einheit,
    dosis: { schema: [...f.dosis.schema] as Dosis['schema'], frei: f.dosis.frei },
    grund: f.grund,
    hinweis: f.hinweis,
  };
}

/** Neue, eindeutige id für Gruppen und Favoriten aus dem Editor. */
export const neueId = (praefix: string) =>
  `${praefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const leererFavorit = (): Favorit => ({
  id: neueId('fav'),
  name: '',
  staerke: '',
  einheit: '',
  dosis: { schema: ['', '', '', ''], frei: '' },
  grund: '',
  hinweis: '',
});

// ---------- Gemeinsamer Stand im Browser ----------

const SPEICHER = 'aufklaerung.medikamente.favoriten';

function liesGemerkt(): FavoritenGruppe[] | null {
  try {
    const roh = localStorage.getItem(SPEICHER);
    const gruppen = roh ? (JSON.parse(roh) as unknown) : null;
    return Array.isArray(gruppen) ? (gruppen as FavoritenGruppe[]) : null;
  } catch {
    return null;
  }
}

interface Stand {
  gruppen: FavoritenGruppe[];
  /** true: die mitgelieferte Liste gilt (keine eigene gespeichert). */
  vorgabe: boolean;
  /** Der Server führt die Liste – nur dann lässt sie sich bearbeiten. */
  amServer: boolean;
  /** Meldung, wenn das Speichern scheiterte. */
  fehler: string | null;
  /** Zählt jede Antwort des Servers hoch (für „Gespeichert“). */
  fassung: number;
}

let stand: Stand = (() => {
  const gemerkt = liesGemerkt();
  return { gruppen: gemerkt ?? VORGABE_FAVORITEN, vorgabe: !gemerkt, amServer: false, fehler: null, fassung: 0 };
})();
const hoerer = new Set<() => void>();
const setze = (neu: Partial<Stand>) => {
  stand = { ...stand, ...neu };
  hoerer.forEach((h) => h());
};

export function useFavoriten(): Stand {
  return useSyncExternalStore(
    (h) => {
      hoerer.add(h);
      return () => hoerer.delete(h);
    },
    () => stand,
  );
}

/** Hört auf die Favoriten vom Server. Im Arztfenster einmal je Sitzung aufrufen. */
export function verbindeFavoriten(sitzung: Sitzung): () => void {
  return sitzung.beiNachricht((n: Nebennachricht) => {
    if (n.t === 'favoriten') {
      const eigene = Array.isArray(n.gruppen) ? (n.gruppen as FavoritenGruppe[]) : null;
      try {
        if (eigene) localStorage.setItem(SPEICHER, JSON.stringify(eigene));
        else localStorage.removeItem(SPEICHER);
      } catch {
        // Ohne Speicher gilt die Liste nur in diesem Fenster.
      }
      setze({
        gruppen: eigene ?? VORGABE_FAVORITEN,
        vorgabe: !eigene,
        amServer: true,
        fehler: null,
        fassung: stand.fassung + 1,
      });
    } else if (n.t === 'favoriten-fehler') {
      setze({ fehler: String(n.text ?? 'Nicht gespeichert.'), fassung: stand.fassung + 1 });
    }
  });
}

/** Eigene Liste speichern – oder mit null die mitgelieferte wiederherstellen. */
export function speichereFavoriten(sitzung: Sitzung, gruppen: FavoritenGruppe[] | null) {
  sitzung.sende({ t: 'favoriten-setzen', gruppen });
}
