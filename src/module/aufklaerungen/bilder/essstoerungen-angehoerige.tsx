import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Was Angehörigen hilft; die Hilfe für sich selbst ist hervorgehoben. */
export default function EssstoerungenAngehoerige() {
  return (
    <Zeichnung titel="Vier Kacheln: in Ruhe ansprechen, ohne Vorwürfe; zuhören und Abwehr aushalten; zum Arzt begleiten; hervorgehoben: Hilfe für Sie selbst bei einer Beratungsstelle">
      {/* Ansprechen: zwei Köpfe, Sprechblase mit Herz */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Ansprechen" unterzeile="ohne Vorwürfe">
        <circle cx="-56" cy="10" r="20" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-90 70 Q-90 38 -56 38 Q-22 38 -22 70" {...KONTUR} fill={F.petrol} />
        <circle cx="56" cy="10" r="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M22 70 Q22 38 56 38 Q90 38 90 70" {...KONTUR} fill={F.petrolHell} />
        <path d="M-40 -76 L30 -76 Q40 -76 40 -66 L40 -38 Q40 -28 30 -28 L-14 -28 L-30 -12 L-26 -28 L-40 -28 Q-50 -28 -50 -38 L-50 -66 Q-50 -76 -40 -76 Z" {...KONTUR} strokeWidth="3" fill={F.petrolDunkel} />
        <path d="M-5 -36 C-22 -46 -24 -58 -16 -63 C-10 -66 -6 -62 -5 -58 C-4 -62 0 -66 6 -63 C14 -58 12 -46 -5 -36 Z" fill={F.kupferHell} />
      </Kachel>

      {/* Zuhören: Ohr */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Zuhören" unterzeile="Abwehr aushalten">
        <path d="M-30 -54 C-30 -92 46 -92 46 -36 C46 -8 24 0 20 20 C16 44 0 58 -22 50" {...KONTUR} strokeWidth="6" fill={F.petrol} />
        <path d="M-8 -40 C-8 -62 24 -62 24 -38 C24 -24 10 -18 6 -6" {...KONTUR} strokeWidth="4" />
        <path d="M-84 -40 Q-66 -14 -84 12 M-66 -26 Q-54 -14 -66 0" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>

      {/* Begleiten: zwei Personen gehen zur Praxis */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Begleiten" unterzeile="zum Arzt">
        <circle cx="-74" cy="-14" r="16" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-100 64 L-100 26 Q-100 8 -74 8 Q-48 8 -48 26 L-48 64" {...KONTUR} fill={F.petrol} />
        <circle cx="-26" cy="-14" r="16" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M-52 64 L-52 26 Q-52 8 -26 8 Q0 8 0 26 L0 64" {...KONTUR} fill={F.petrolHell} />
        <Pfeil d="M12 30 L34 30" farbe={F.leise} breite={4} />
        <path d="M44 0 L72 -26 L100 0 L100 64 L44 64 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
        <path d="M72 10 L72 38 M58 24 L86 24" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
      </Kachel>

      {/* Hilfe für Sie: Telefon */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Hilfe für Sie" unterzeile="Beratungsstelle">
        <path d="M-60 -50 Q-74 -36 -62 -6 Q-40 44 10 64 Q36 72 50 56 L62 42 Q68 34 58 26 L30 8 Q22 4 14 12 L4 22 Q-20 10 -34 -16 L-24 -26 Q-16 -34 -22 -42 L-40 -66 Q-48 -74 -56 -66 Z" {...KONTUR} fill={F.petrol} />
        <path d="M20 -50 Q50 -48 58 -18 M26 -72 Q74 -68 82 -22" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
