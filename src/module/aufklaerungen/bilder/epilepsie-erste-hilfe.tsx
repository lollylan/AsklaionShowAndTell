import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';

/** Erste Hilfe beim Anfall in vier Schritten. */
export default function EpilepsieErsteHilfe() {
  return (
    <Zeichnung titel="Erste Hilfe beim Anfall in vier Kacheln: auf die Uhr schauen; den Kopf polstern; hervorgehoben: nichts in den Mund stecken und nicht festhalten; danach die stabile Seitenlage">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Uhrzeit merken" unterzeile="Ruhe bewahren">
        <circle cx="0" cy="-4" r="66" {...KONTUR} fill={F.petrolDunkel} />
        <path d="M0 -4 L0 -48 M0 -4 L30 14" {...KONTUR} strokeWidth="6" />
        <circle cx="0" cy="-4" r="6" fill={F.linie} />
        <path d="M0 -62 A58 58 0 0 1 50 -33" fill="none" stroke={F.kupferHell} strokeWidth="8" strokeLinecap="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Kopf polstern" unterzeile="Gegenstände weg">
        {/* liegende Person, Kopf auf einem Kissen */}
        <path d="M-96 50 L96 50" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <rect x="-98" y="10" width="80" height="34" rx="16" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
        <path d="M-20 14 L88 14" fill="none" stroke={F.linie} strokeWidth="40" strokeLinecap="round" />
        <path d="M-20 14 L88 14" fill="none" stroke={F.petrol} strokeWidth="32" strokeLinecap="round" />
        <circle cx="-56" cy="-10" r="28" {...KONTUR} fill={F.petrol} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Nichts in den Mund" unterzeile="nicht festhalten">
        <path d="M-40 -6 Q0 22 40 -6 Q0 46 -40 -6 Z" {...KONTUR} fill={F.kupferHell} />
        <rect x="-8" y="-58" width="16" height="70" rx="6" {...KONTUR} strokeWidth="3" fill={F.creme} />
        <Verboten r={70} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Seitenlage" unterzeile="danach, dabeibleiben">
        {/* Person auf der Seite: unteres Bein gestreckt, oberes angewinkelt, Kopf überstreckt */}
        <path d="M-96 50 L96 50" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <path d="M24 36 L94 40" fill="none" stroke={F.linie} strokeWidth="22" strokeLinecap="round" />
        <path d="M24 36 L94 40" fill="none" stroke={F.petrolDunkel} strokeWidth="14" strokeLinecap="round" />
        <path d="M-44 24 L30 24" fill="none" stroke={F.linie} strokeWidth="38" strokeLinecap="round" />
        <path d="M-44 24 L30 24" fill="none" stroke={F.petrol} strokeWidth="30" strokeLinecap="round" />
        <path d="M24 18 L60 -8 L90 18" fill="none" stroke={F.linie} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 18 L60 -8 L90 18" fill="none" stroke={F.petrolHell} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-76" cy="22" r="24" {...KONTUR} fill={F.petrol} />
      </Kachel>
    </Zeichnung>
  );
}
