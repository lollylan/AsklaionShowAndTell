import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';
import { Kapsel } from './nerven-teile';

/** Typische Auslöser eines Anfalls; die vergessene Tablette ist hervorgehoben. */
export default function EpilepsieAusloeser() {
  return (
    <Zeichnung titel="Vier Kacheln mit Auslösern eines Anfalls: Schlafmangel; Alkohol; hervorgehoben vergessene Tabletten, deshalb regelmäßig einnehmen; Flackerlicht, nur bei wenigen">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Schlafmangel" unterzeile="zu kurze Nächte">
        <path d="M10 -70 A62 62 0 1 0 64 22 A50 50 0 1 1 10 -70 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M44 -62 L66 -62 L44 -38 L66 -38 M74 -30 L88 -30 L74 -14 L88 -14" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Alkohol" unterzeile="auch der Entzug">
        <path d="M-44 -70 L44 -70 L36 -10 Q30 20 0 22 Q-30 20 -36 -10 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-39 -40 L39 -40 L35 -10 Q30 14 0 16 Q-30 14 -35 -10 Z" fill={F.kupferHell} />
        <path d="M0 22 L0 60 M-30 64 L30 64" {...KONTUR} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} warnung etikett="Tabletten vergessen" unterzeile="regelmäßig nehmen">
        {/* Wochenbox, ein Fach noch voll */}
        <rect x="-96" y="-30" width="192" height="64" rx="10" {...KONTUR} fill={F.petrolDunkel} />
        {[-72, -24, 24, 72].map((x) => (
          <rect key={x} x={x - 20} y="-22" width="40" height="48" rx="6" fill={F.petrol} stroke={F.leise} strokeWidth="2" />
        ))}
        <g transform="translate(24 2) scale(0.42)">
          <Kapsel drehung={-40} />
        </g>
        <path d="M24 -62 L24 -44" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <circle cx="24" cy="-76" r="4" fill={F.kupfer} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Flackerlicht" unterzeile="nur bei wenigen">
        <rect x="-64" y="-56" width="128" height="88" rx="10" {...KONTUR} fill={F.petrolDunkel} />
        <rect x="-52" y="-44" width="104" height="64" rx="4" fill={F.creme} opacity="0.8" />
        <path d="M-24 32 L-34 56 M24 32 L34 56 M-44 58 L44 58" {...KONTUR} strokeWidth="3" />
      </Kachel>
    </Zeichnung>
  );
}
