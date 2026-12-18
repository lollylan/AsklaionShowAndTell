import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Wenn Aphthen immer wiederkommen: Blutwerte, Darm, Zahnarzt; nach drei Wochen ohne Heilung abklären. */
export default function AphthenMundgeruchAbklaeren() {
  return (
    <Zeichnung titel="Vier Kacheln: bei häufigen Aphthen die Blutwerte Vitamin B12, Eisen und Folsäure prüfen; an Darmkrankheiten wie Zöliakie denken; beim Zahnarzt drückende Prothesen und scharfe Kanten beheben; hervorgehoben: eine wunde Stelle, die nach drei Wochen nicht verheilt ist, abklären lassen">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Blutwerte" unterzeile="B12, Eisen, Folsäure">
        <path d="M0 -76 C0 -76 -46 -14 -46 18 A46 46 0 0 0 46 18 C46 -14 0 -76 0 -76 Z" {...KONTUR} fill={F.kupfer} />
        <path d="M-22 20 A22 22 0 0 0 0 42" {...KONTUR} stroke={F.kupferHell} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="Darm" unterzeile="Zöliakie, Entzündung">
        {/* Darmschlingen */}
        <path
          d="M-70 -50 L70 -50 Q90 -50 90 -30 Q90 -10 70 -10 L-60 -10 Q-80 -10 -80 10 Q-80 30 -60 30 L60 30 Q80 30 80 50 Q80 66 60 66 L10 66"
          fill="none"
          stroke={F.linie}
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M-70 -50 L70 -50 Q90 -50 90 -30 Q90 -10 70 -10 L-60 -10 Q-80 -10 -80 10 Q-80 30 -60 30 L60 30 Q80 30 80 50 Q80 66 60 66 L10 66"
          fill="none"
          stroke={F.petrol}
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Zahnarzt" unterzeile="Prothese, scharfe Kanten">
        <path
          d="M-48 -70 C-20 -80 -10 -64 0 -64 C10 -64 20 -80 48 -70 C72 -60 66 -20 56 6 C48 28 44 70 30 70 C14 70 14 20 0 20 C-14 20 -14 70 -30 70 C-44 70 -48 28 -56 6 C-66 -20 -72 -60 -48 -70 Z"
          {...KONTUR}
          fill={F.creme}
        />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} warnung etikett="drei Wochen" unterzeile="nicht verheilt: abklären">
        {/* Kalender */}
        <rect x="-64" y="-58" width="128" height="120" rx="12" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M-64 -26 L64 -26" stroke={F.linie} strokeWidth="4" />
        <path d="M-34 -72 L-34 -46 M34 -72 L34 -46" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <g fill={F.kupfer}>
          {[0, 1, 2].map((z) =>
            [0, 1, 2, 3, 4, 5, 6].map((s) => <rect key={`${z}-${s}`} x={-54 + s * 16} y={-14 + z * 24} width="11" height="14" rx="3" />),
          )}
        </g>
      </Kachel>
    </Zeichnung>
  );
}
