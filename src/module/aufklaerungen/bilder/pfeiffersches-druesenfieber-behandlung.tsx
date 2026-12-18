import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel, Verboten } from './kacheln-teile';

/** Was bei Pfeifferschem Drüsenfieber hilft und was nicht; das Antibiotikum ist hervorgehoben durchgestrichen. */
export default function PfeifferschesDruesenfieberBehandlung() {
  return (
    <Zeichnung titel="Vier Kacheln: hervorgehoben kein Antibiotikum, denn Amoxicillin macht oft Ausschlag; gegen Schmerzen und Fieber Ibuprofen oder Paracetamol; Ruhe und viel Schlaf; viel trinken und weich essen">
      {/* kein Antibiotikum: Kapsel, durchgestrichen */}
      <Kachel spalte={0} zeile={0} ab={0.6} warnung etikett="kein Antibiotikum" unterzeile="Amoxicillin: Ausschlag">
        <g transform="rotate(-35)">
          <path d="M0 -24 L-40 -24 A24 24 0 0 0 -40 24 L0 24 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
          <path d="M0 -24 L40 -24 A24 24 0 0 1 40 24 L0 24 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        </g>
        <Verboten />
      </Kachel>

      {/* Schmerzmittel: zwei Tabletten */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="gegen Schmerzen" unterzeile="Ibuprofen, Paracetamol">
        <circle cx="-30" cy="0" r="40" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M-58 0 L-2 0" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <circle cx="44" cy="16" r="32" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M22 16 L66 16" stroke={F.linie} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </Kachel>

      {/* Ruhe: Bett mit Kissen */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Ruhe" unterzeile="schonen, viel schlafen">
        <path d="M-90 -40 L-90 50 M90 0 L90 50" {...KONTUR} strokeWidth="6" />
        <rect x="-90" y="0" width="180" height="26" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <rect x="-78" y="-26" width="50" height="26" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M-26 0 Q10 -30 86 -4 L86 0 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M30 -70 L50 -70 L30 -50 L50 -50" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      {/* viel trinken: Tasse mit Dampf */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="viel trinken" unterzeile="weich essen">
        <path d="M-56 -20 L44 -20 L36 50 Q34 62 22 62 L-34 62 Q-46 62 -48 50 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M44 -2 Q74 -2 70 22 Q66 40 40 38" {...KONTUR} />
        <path d="M-30 -40 Q-40 -56 -30 -70 M-6 -40 Q-16 -56 -6 -70 M18 -40 Q8 -56 18 -70" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
