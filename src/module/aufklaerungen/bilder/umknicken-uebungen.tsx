import { Etikett, F, Unterzeile, Zeichnung } from './bausteine';

/** Strichfigur auf einem Bein, Arme seitlich zum Ausbalancieren; Fuß bei (x, fussY). */
function Figur({ x, fussY }: { x: number; fussY: number }) {
  const h = fussY - 180;
  return (
    <g stroke={F.linie} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx={x} cy={fussY - 350} r="28" fill={F.petrolHell} strokeWidth="4" />
      <path d={`M${x} ${fussY - 320} L${x} ${h}`} />
      <path d={`M${x} ${fussY - 290} L${x - 80} ${fussY - 270} M${x} ${fussY - 290} L${x + 80} ${fussY - 270}`} />
      <path d={`M${x} ${h} L${x} ${fussY} M${x - 14} ${fussY} L${x + 26} ${fussY}`} />
      <path d={`M${x} ${h} L${x + 40} ${h + 70} L${x + 20} ${h + 120}`} />
    </g>
  );
}

/** Gleichgewicht üben: auf einem Bein stehen, später auf Kissen oder Wackelbrett. */
export default function UmknickenUebungen() {
  return (
    <Zeichnung titel="Zwei Figuren üben das Gleichgewicht: links auf einem Bein auf dem Boden, erst mit offenen, dann mit geschlossenen Augen; rechts auf einem Bein auf einem Wackelbrett oder Kissen">
      <Etikett x={360} y={64} anker="middle">
        Gleichgewicht üben
      </Etikett>

      <line x1="80" y1="560" x2="320" y2="560" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <g className="umknicken-uebungen-links">
        <Figur x={200} fussY={552} />
      </g>

      <line x1="400" y1="590" x2="640" y2="590" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <g className="umknicken-uebungen-rechts">
        <path d="M490 560 A30 30 0 0 0 550 560 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <rect x="430" y="546" width="180" height="16" rx="6" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <Figur x={520} fussY={538} />
      </g>

      <Etikett x={200} y={636} anker="middle">
        Auf einem Bein
      </Etikett>
      <Unterzeile x={200} y={668} anker="middle">
        Augen auf, dann zu
      </Unterzeile>
      <Etikett x={520} y={636} anker="middle">
        Wackelbrett
      </Etikett>
      <Unterzeile x={520} y={668} anker="middle">
        oder Kissen
      </Unterzeile>
    </Zeichnung>
  );
}
