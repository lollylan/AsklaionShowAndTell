import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

const X0 = 59;
const ZELLE = 38;
const SCHRITT = 43;
const BALKEN_Y = 290;

/** Pilzcreme, Dauer der Behandlung über zwei Wochen und was bei häufigen Rückfällen geprüft wird. */
export default function BalanitisBehandlung() {
  return (
    <Zeichnung titel="Oben eine Cremetube: Pilzcreme, zum Beispiel Clotrimazol. In der Mitte vierzehn Tage als Kästchen: die Rötung lässt nach und nach, auch nach dem Abheilen wird noch einige Tage weiter gecremt. Unten, hervorgehoben: Kommt es immer wieder, prüfen wir den Blutzucker und machen einen Abstrich">
      {/* Cremetube */}
      <path d="M110 112 L300 112 Q312 112 312 124 L312 178 Q312 190 300 190 L110 190 L96 180 L96 122 Z" {...KONTUR} fill={F.petrolHell} />
      <path d="M96 122 L110 112 L110 190 L96 180" fill="none" stroke={F.linie} strokeWidth="3" />
      <rect x="312" y="130" width="40" height="42" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d="M368 152 Q384 130 402 146 Q420 160 404 172 Q388 180 372 168 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <Etikett x={440} y={142}>
        Pilzcreme
      </Etikett>
      <Unterzeile x={440} y={174}>
        z. B. Clotrimazol
      </Unterzeile>

      {/* vierzehn Tage */}
      <Etikett x={360} y={262} anker="middle">
        ein bis zwei Wochen
      </Etikett>
      {Array.from({ length: 14 }, (_, i) => (
        <Folge key={i} ab={0.6 + i * 0.15}>
          <rect
            x={X0 + i * SCHRITT}
            y={BALKEN_Y}
            width={ZELLE}
            height="50"
            rx="6"
            fill={i < 9 ? F.kupfer : F.petrolHell}
            opacity={i < 9 ? 1 - i * 0.08 : 1}
            stroke={F.linie}
            strokeWidth="2"
          />
        </Folge>
      ))}
      <Unterzeile x={X0} y={BALKEN_Y + 82}>
        Tag 1
      </Unterzeile>
      <Unterzeile x={X0 + 13 * SCHRITT + ZELLE} y={BALKEN_Y + 82} anker="end">
        Tag 14
      </Unterzeile>
      <path
        d={`M${X0 + 9 * SCHRITT} ${BALKEN_Y + 98} L${X0 + 9 * SCHRITT} ${BALKEN_Y + 108} L${X0 + 13 * SCHRITT + ZELLE} ${BALKEN_Y + 108} L${X0 + 13 * SCHRITT + ZELLE} ${BALKEN_Y + 98}`}
        fill="none"
        stroke={F.leise}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Unterzeile x={(X0 + 9 * SCHRITT + X0 + 13 * SCHRITT + ZELLE) / 2} y={BALKEN_Y + 138} anker="middle">
        nach dem Abheilen weiter
      </Unterzeile>

      {/* bei Rückfällen */}
      <Folge ab={3.0}>
        <rect x="40" y="474" width="640" height="210" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={516} anker="middle" farbe={F.kupferHell}>
          Kommt es immer wieder?
        </Etikett>
        {/* Blutstropfen */}
        <path d="M200 540 C200 540 172 576 172 594 A28 28 0 0 0 228 594 C228 576 200 540 200 540 Z" {...KONTUR} fill={F.kupfer} />
        <Unterzeile x={200} y={660} anker="middle">
          Blutzucker prüfen
        </Unterzeile>
        {/* Abstrichtupfer */}
        <g transform="rotate(-30 520 590)">
          <line x1="470" y1="590" x2="572" y2="590" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="582" cy="590" rx="18" ry="11" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        </g>
        <Unterzeile x={520} y={660} anker="middle">
          Abstrich
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
