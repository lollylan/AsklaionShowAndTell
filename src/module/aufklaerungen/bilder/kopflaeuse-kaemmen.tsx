import { F, KONTUR, Pfeil, Zeichnung } from './bausteine';
import { Kamm, Laus, Tropfen } from './haut-infekte-teile';
import { Kachel } from './kacheln-teile';

/** Nasses Auskämmen in vier Schritten. */
export default function KopflaeuseKaemmen() {
  return (
    <Zeichnung titel="Vier Kacheln, nacheinander: reichlich Pflegespülung ins nasse Haar; erst mit einem normalen Kamm entwirren; dann mit dem Läusekamm Strähne für Strähne vom Ansatz bis zur Spitze kämmen; den Kamm nach jedem Zug auf einem Küchentuch abstreifen und nachsehen">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Pflegespülung" unterzeile="ins nasse Haar">
        <path d="M-30 -40 L30 -40 L34 60 Q34 70 24 70 L-24 70 Q-34 70 -34 60 Z" {...KONTUR} fill={F.petrolHell} />
        <rect x="-14" y="-62" width="28" height="22" rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <path d="M14 -56 L40 -70" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <Tropfen x={58} y={-40} r={8} farbe={F.creme} />
        <Tropfen x={64} y={0} r={7} farbe={F.creme} />
      </Kachel>

      <Kachel spalte={1} zeile={0} ab={1.3} etikett="erst entwirren" unterzeile="mit normalem Kamm">
        <rect x="-80" y="-24" width="160" height="26" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <g stroke={F.linie} strokeWidth="5" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1={-66 + i * 19} y1="2" x2={-66 + i * 19} y2="50" />
          ))}
        </g>
      </Kachel>

      <Kachel spalte={0} zeile={1} ab={2.0} etikett="Läusekamm" unterzeile="Strähne für Strähne">
        <g stroke={F.leise} strokeWidth="3" strokeLinecap="round">
          {[-50, -36, -22, -8, 6, 20, 34, 48].map((x) => (
            <path key={x} d={`M${x} -80 Q${x + 6} -10 ${x - 2} 66`} fill="none" />
          ))}
        </g>
        <g transform="translate(0 -40) scale(0.8)">
          <Kamm />
        </g>
        <Pfeil d="M84 -60 L84 50" farbe={F.creme} breite={5} />
      </Kachel>

      <Kachel spalte={1} zeile={1} ab={2.7} etikett="abstreifen" unterzeile="auf ein Küchentuch">
        <rect x="-80" y="-10" width="160" height="78" rx="6" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M-40 -10 L-40 68 M0 -10 L0 68 M40 -10 L40 68" stroke={F.leise} strokeWidth="2" strokeDasharray="4 5" />
        <g transform="translate(-30 28)">
          <Laus s={0.32} />
        </g>
        <g transform="translate(26 40) rotate(30)">
          <Laus s={0.32} />
        </g>
        <g transform="translate(0 -44) scale(0.8)">
          <Kamm />
        </g>
      </Kachel>
    </Zeichnung>
  );
}
