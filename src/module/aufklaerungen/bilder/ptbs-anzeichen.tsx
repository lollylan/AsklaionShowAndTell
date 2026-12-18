import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vier Gruppen von Anzeichen einer PTBS; das Wiedererleben ist hervorgehoben. */
export default function PtbsAnzeichen() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben das Wiedererleben mit Flashbacks und Albträumen; Vermeidung von Orten und Menschen; Übererregung, schreckhaft und schlaflos; Gefühle wie betäubt, Schuld und Scham">
      {/* Wiedererleben: Kopf mit kreisendem Pfeil */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="Wiedererleben" unterzeile="Flashbacks, Albträume">
        <path
          d="M-40 70 L-40 40 C-70 26 -78 -6 -74 -30 C-68 -66 -36 -84 0 -84 C40 -84 64 -58 62 -26 L74 -2 L62 4 L64 22 C64 34 54 38 42 36 L38 70"
          {...KONTUR}
          fill={F.petrol}
        />
        <Pfeil d="M-24 -10 A28 28 0 1 1 -4 18" farbe={F.kupferHell} breite={5} />
        <path d="M4 -46 L-6 -26 L4 -26 L-4 -8" fill="none" stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      {/* Vermeidung: Person kehrt vor einer Tür um */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Vermeidung" unterzeile="Orte, Menschen meiden">
        <rect x="30" y="-70" width="60" height="136" rx="4" {...KONTUR} fill={F.petrolDunkel} />
        <circle cx="76" cy="0" r="5" fill={F.linie} />
        <circle cx="-56" cy="-30" r="18" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-82 66 L-82 18 Q-82 -4 -56 -4 Q-30 -4 -30 18 L-30 66" {...KONTUR} fill={F.petrol} />
        <Pfeil d="M-16 40 L10 40 Q22 40 22 28 Q22 16 10 16 L-14 16" farbe={F.kupferHell} breite={4} />
      </Kachel>

      {/* Übererregung: Glocke schlägt an */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Übererregung" unterzeile="schreckhaft, schlaflos">
        <path d="M-46 36 L-46 -10 Q-46 -54 0 -56 Q46 -54 46 -10 L46 36 L58 50 L-58 50 Z" {...KONTUR} fill={F.petrol} />
        <circle cx="0" cy="60" r="10" fill={F.linie} />
        <path d="M-72 -40 L-86 -54 M-80 -10 L-98 -12 M72 -40 L86 -54 M80 -10 L98 -12" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Kachel>

      {/* Gefühle: blasses Herz mit Riss */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Gefühle" unterzeile="betäubt, Schuld, Scham">
        <path d="M0 64 C-60 24 -84 -6 -70 -38 C-58 -66 -20 -66 0 -36 C20 -66 58 -66 70 -38 C84 -6 60 24 0 64 Z" {...KONTUR} fill={F.petrolDunkel} />
        <path d="M0 -36 L-10 -6 L8 10 L-6 34 L0 64" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>
    </Zeichnung>
  );
}
