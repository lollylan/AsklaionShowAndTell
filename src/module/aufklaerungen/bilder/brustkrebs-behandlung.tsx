import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Vier Bausteine der Brustkrebsbehandlung. */
export default function BrustkrebsBehandlung() {
  return (
    <Zeichnung titel="Vier Bausteine der Behandlung: die Operation, meist brusterhaltend; danach die Bestrahlung; Antihormontabletten über Jahre, wenn der Tumor auf Hormone reagiert; Chemotherapie oder Antikörper je nach Tumor">
      {/* Operation: Skalpell */}
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Operation" unterzeile="meist brusterhaltend">
        <g transform="rotate(-32)">
          <rect x="-90" y="-9" width="104" height="18" rx="9" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <path d="M14 -9 L74 -9 Q92 -6 58 14 L14 9 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        </g>
      </Kachel>

      {/* Bestrahlung: Strahlen auf einen Punkt */}
      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Bestrahlung" unterzeile="nach der Operation">
        <circle cx="0" cy="40" r="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        {[-52, -26, 0, 26, 52].map((x) => (
          <path key={x} d={`M${x * 1.5} -64 L${x * 0.35} 12`} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" strokeDasharray="10 9" />
        ))}
      </Kachel>

      {/* Antihormone: Tablette und Kalenderblatt */}
      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Antihormone" unterzeile="Tablette über Jahre">
        <rect x="-10" y="-50" width="92" height="92" rx="10" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-10 -24 L82 -24" stroke={F.linie} strokeWidth="4" />
        {[8, 36, 64].map((x) => [-4, 22].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={F.leise} />))}
        <circle cx="-52" cy="10" r="26" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M-70 10 L-34 10" stroke={F.leise} strokeWidth="3" />
      </Kachel>

      {/* Chemo, Antikörper: Infusion */}
      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Chemo, Antikörper" unterzeile="je nach Tumor">
        <path d="M0 -76 L0 -62" {...KONTUR} />
        <rect x="-30" y="-62" width="60" height="78" rx="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <path d="M0 16 L0 34" {...KONTUR} strokeWidth={3} />
        <path d="M0 44 C0 44 -9 56 -9 62 A9 9 0 0 0 9 62 C9 56 0 44 0 44 Z" fill={F.kupferHell} />
      </Kachel>
    </Zeichnung>
  );
}
