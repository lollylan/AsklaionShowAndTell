import { Etikett, F, Fluss, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { AugeSchnitt } from './augen-teile';

const S = 1.3;
const M: [number, number] = [330, 340];

/** Ein Punkt des Schnittbilds in Bildschirmkoordinaten. */
function auf([x, y]: [number, number]): [number, number] {
  return [M[0] + x * S, M[1] + y * S];
}

/** Weg des Kammerwassers: vom Strahlenkörper durch die Pupille in die Vorderkammer, dann zum Kammerwinkel. */
const WEG_OBEN = 'M-106 -74 Q-112 -40 -118 -18 Q-150 -16 -152 -42 Q-150 -62 -136 -70';
const WEG_UNTEN = 'M-106 74 Q-112 40 -118 18 Q-150 16 -152 42 Q-150 62 -136 70';

/** Grüner Star: Das Kammerwasser fließt schlecht ab, der Druck steigt und schädigt den Sehnerv. */
export default function GruenerStar() {
  return (
    <Zeichnung titel="Auge im Schnitt: Kammerwasser fließt vorn durch die Pupille zum Abfluss im Kammerwinkel; der Abfluss stockt, der Druck im Auge steigt und drückt hinten auf den Sehnerv, der dadurch Schaden nimmt">
      <g transform={`translate(${M[0]} ${M[1]}) scale(${S})`}>
        <AugeSchnitt sehnerv>
          <g fill="none" stroke={F.creme} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" opacity="0.8">
            <path d={WEG_OBEN} />
            <path d={WEG_UNTEN} />
          </g>
          <Fluss d={WEG_OBEN} farbe={F.creme} breite={6} dauer={1.8} />
          <Fluss d={WEG_UNTEN} farbe={F.creme} breite={6} dauer={1.8} ab={0.9} />
          {/* stockender Abfluss im Kammerwinkel */}
          <circle cx="-136" cy="-70" r="7" fill={F.kupfer} />
          <circle cx="-136" cy="70" r="7" fill={F.kupfer} />
          {/* Druck von innen gegen die Rückwand und den Sehnerv */}
          <g className="gruener-star-druck">
            <Pfeil d="M-10 10 L80 -64" farbe={F.kupferHell} breite={6} />
            <Pfeil d="M0 18 L104 30" farbe={F.kupferHell} breite={6} />
            <Pfeil d="M-10 30 L70 100" farbe={F.kupferHell} breite={6} />
          </g>
        </AugeSchnitt>
      </g>

      <Etikett x={M[0] + 10} y={M[1] - 96} anker="middle" farbe={F.kupferHell}>
        Druck
      </Etikett>

      <Etikett x={40} y={86}>
        Kammerwasser
      </Etikett>
      <Zeiger von={[120, 100]} nach={auf([-150, -46])} />

      <Etikett x={40} y={640} farbe={F.kupferHell}>
        Abfluss stockt
      </Etikett>
      <Zeiger von={[120, 612]} nach={auf([-136, 76])} />

      <Etikett x={610} y={600} anker="middle" farbe={F.kupferHell}>
        Sehnerv
      </Etikett>
      <Unterzeile x={610} y={632} anker="middle">
        nimmt Schaden
      </Unterzeile>
      <Zeiger von={[610, 572]} nach={auf([200, 50])} />
    </Zeichnung>
  );
}
