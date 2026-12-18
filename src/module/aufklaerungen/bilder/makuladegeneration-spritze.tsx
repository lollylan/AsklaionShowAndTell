import { Etikett, F, Fluss, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { AugeSchnitt, MAKULA } from './augen-teile';

const S = 1.2;
const M: [number, number] = [330, 360];

/** Weg des Medikaments von der Nadelspitze durch den Glaskörper zur Makula. */
const WEG = `M-92 66 Q20 60 ${MAKULA[0] - 10} ${MAKULA[1] + 4}`;

/** Feuchte Makuladegeneration: Medikament wird in den Glaskörper gespritzt und wirkt an der Makula. */
export default function MakuladegenerationSpritze() {
  return (
    <Zeichnung titel="Auge im Schnitt: eine feine Nadel geht seitlich durch die Augenwand in den Glaskörper; das Medikament verteilt sich und erreicht die Netzhautmitte, die Makula">
      <g transform={`translate(${M[0]} ${M[1]}) scale(${S})`}>
        <AugeSchnitt makula>
          <path d={WEG} fill="none" stroke={F.creme} strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" opacity="0.8" />
          <Fluss d={WEG} farbe={F.creme} breite={8} dauer={1.8} ab={0.6} />
          {/* Spritze: Kolben außen, Nadel durch die Augenwand */}
          <g transform="rotate(-27 -92 66)">
            <path d="M-92 66 L-152 66" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
            <rect x="-236" y="52" width="84" height="28" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
            <path d="M-236 66 L-256 66 M-256 48 L-256 84" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
          </g>
        </AugeSchnitt>
      </g>

      <Etikett x={40} y={78}>
        Spritze ins Auge
      </Etikett>
      <Unterzeile x={40} y={110}>
        Auge betäubt, dauert kurz
      </Unterzeile>

      <Etikett x={610} y={120} anker="middle" farbe={F.kupferHell}>
        Makula
      </Etikett>
      <Unterzeile x={610} y={152} anker="middle">
        Netzhautmitte
      </Unterzeile>
      <Zeiger von={[600, 166]} nach={[M[0] + MAKULA[0] * S, M[1] - 20]} />

      <Unterzeile x={360} y={672} anker="middle" farbe={F.linie}>
        regelmäßig, oft über Jahre
      </Unterzeile>
    </Zeichnung>
  );
}
