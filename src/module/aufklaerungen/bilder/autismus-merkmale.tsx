import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vier typische Merkmale von Autismus; die starke Wahrnehmung von Reizen ist hervorgehoben. */
export default function AutismusMerkmale() {
  return (
    <Zeichnung titel="Vier Kacheln: Kontakt mit anderen fällt schwer, Mimik ist schwer zu deuten; feste Abläufe geben Sicherheit; Spezialinteressen mit viel Wissen; hervorgehoben: Reize wie Geräusche kommen stärker an">
      {/* Kontakt: zwei Köpfe, dazwischen ein Fragezeichen */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Kontakt" unterzeile="Mimik schwer zu deuten">
        <circle cx="-56" cy="-18" r="22" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-92 52 Q-92 14 -56 14 Q-20 14 -20 52" {...KONTUR} fill={F.petrol} />
        <circle cx="56" cy="-18" r="22" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M20 52 Q20 14 56 14 Q92 14 92 52" {...KONTUR} fill={F.petrol} />
        <path d="M-12 -52 Q-12 -70 2 -70 Q16 -70 16 -56 Q16 -44 2 -40 L2 -26" {...KONTUR} stroke={F.kupferHell} strokeWidth="6" />
        <circle cx="2" cy="-10" r="4.5" fill={F.kupferHell} />
      </Kachel>

      {/* feste Abläufe: Kreislauf aus Pfeilen um drei Punkte */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="feste Abläufe" unterzeile="geben Sicherheit">
        <Pfeil d="M-56 -8 A58 58 0 0 1 48 -32" farbe={F.linie} />
        <Pfeil d="M56 12 A58 58 0 0 1 -40 42" farbe={F.linie} />
        {[-28, 0, 28].map((x) => (
          <circle key={x} cx={x} cy="4" r="9" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        ))}
      </Kachel>

      {/* Spezialinteressen: offenes Buch mit Stern */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Spezialinteressen" unterzeile="viel Wissen">
        <path d="M-70 0 Q-34 -16 0 4 Q34 -16 70 0 L70 62 Q34 46 0 66 Q-34 46 -70 62 Z" {...KONTUR} fill={F.petrol} />
        <path d="M0 4 L0 66" {...KONTUR} strokeWidth="3" />
        <path d="M-56 16 Q-32 6 -12 18 M-56 32 Q-32 22 -12 34 M12 18 Q32 6 56 16 M12 34 Q32 22 56 32" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <path d="M0 -70 L9 -50 L30 -48 L14 -34 L19 -13 L0 -24 L-19 -13 L-14 -34 L-30 -48 L-9 -50 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      </Kachel>

      {/* Reize: Ohr mit starken Schallwellen */}
      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="Reize" unterzeile="kommen stärker an">
        <path d="M-46 -40 C-46 -78 20 -78 20 -30 C20 -6 0 0 -4 18 C-8 40 -22 52 -40 46" {...KONTUR} strokeWidth="6" fill={F.petrol} />
        <path d="M-26 -30 C-26 -50 2 -50 2 -30 C2 -18 -10 -14 -14 -4" {...KONTUR} strokeWidth="4" />
        <path d="M40 -26 Q54 0 40 26" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <path d="M58 -46 Q80 0 58 46" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <path d="M76 -64 Q104 0 76 64" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
