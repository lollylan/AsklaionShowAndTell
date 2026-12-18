import { F, KONTUR, Zeichnung } from './bausteine';
import { Verboten, Kachel } from './kacheln-teile';

/** Selbst tun bei starkem Schwitzen. */
export default function HyperhidroseSelbst() {
  return (
    <Zeichnung titel="Vier Kacheln: das Antitranspirant abends auf die trockene Haut auftragen; luftige Kleidung tragen; die Schuhe täglich wechseln; Auslöser wie scharfes Essen, Alkohol und heiße Getränke meiden">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="abends auftragen" unterzeile="auf trockene Haut">
        {/* Mond und Roller */}
        <path d="M-40 -74 A34 34 0 1 0 -6 -30 A26 26 0 1 1 -40 -74 Z" fill={F.kupferHell} />
        <rect x="14" y="-40" width="56" height="104" rx="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x="20" y="-62" width="44" height="26" rx="10" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="luftige Kleidung" unterzeile="die Feuchtigkeit aufnimmt">
        {/* T-Shirt */}
        <path
          d="M-30 -70 Q0 -52 30 -70 L80 -44 L62 -6 L44 -14 L44 66 L-44 66 L-44 -14 L-62 -6 L-80 -44 Z"
          {...KONTUR}
          fill={F.petrol}
        />
        <path d="M-20 10 Q-10 0 0 10 Q10 20 20 10 M-20 34 Q-10 24 0 34 Q10 44 20 34" {...KONTUR} stroke={F.leise} strokeWidth={3} />
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Schuhe wechseln" unterzeile="jeden Tag ein anderes Paar">
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 48} 0) scale(0.55)`}>
            <path d="M-84 50 L-84 -6 Q-84 -30 -60 -34 L-10 -40 Q10 -62 40 -56 Q86 -40 86 10 L86 50 Z" {...KONTUR} strokeWidth={6} fill={s < 0 ? F.petrol : F.petrolHell} />
            <path d="M-84 50 L86 50" stroke={F.linie} strokeWidth="12" strokeLinecap="round" />
          </g>
        ))}
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="Auslöser meiden" unterzeile="scharf, Alkohol, heiß">
        {/* Chilischote, durchgestrichen */}
        <path d="M-40 30 C-10 40 30 20 40 -24 C30 -12 0 6 -34 8 C-50 10 -54 26 -40 30 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M40 -24 Q46 -40 34 -48" fill="none" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
        <Verboten r={70} />
      </Kachel>
    </Zeichnung>
  );
}
