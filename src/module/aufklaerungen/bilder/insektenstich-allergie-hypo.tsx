import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

const BALKEN_Y = 470;
const START = 60;
const AUFBAU_ENDE = 140;
const ENDE = 570;
const SPRITZEN = Array.from({ length: 11 }, (_, i) => AUFBAU_ENDE + 22 + i * 39);

/**
 * Oben der Allergietest (Haut und Blut). Unten die Hyposensibilisierung als Zeitleiste: kurzer
 * Aufbau, danach alle vier bis sechs Wochen eine Spritze, drei bis fünf Jahre lang; am Ende Schutz.
 */
export default function InsektenstichAllergieHypo() {
  return (
    <Zeichnung titel="Oben ein Unterarm mit Pricktest und ein Blutröhrchen: Allergietest an Haut und Blut. Unten eine Zeitleiste: kurzer Aufbau, danach regelmäßige Spritzen alle vier bis sechs Wochen, insgesamt drei bis fünf Jahre; am Ende ein Schild für den Schutz">
      {/* Allergietest */}
      <g transform="translate(0 60)">
      <rect x="40" y="96" width="300" height="80" rx="40" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {[100, 160, 220, 280].map((x, i) => (
        <g key={x}>
          {i === 2 && <circle cx={x} cy="136" r="20" fill={F.kupferHell} opacity="0.85" />}
          <circle cx={x} cy="136" r="5" fill={i === 2 ? F.kupfer : F.linie} />
        </g>
      ))}
      <g transform="translate(390 136) rotate(20)">
        <rect x="-14" y="-52" width="28" height="104" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <rect x="-10" y="0" width="20" height="48" rx="8" fill={F.kupfer} />
        <rect x="-17" y="-62" width="34" height="18" rx="5" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </g>
      <Etikett x={450} y={128}>
        Allergietest
      </Etikett>
      <Unterzeile x={450} y={160}>
        Haut und Blut
      </Unterzeile>
      </g>

      {/* Zeitleiste */}
      <rect x={START} y={BALKEN_Y - 20} width={ENDE - START} height="40" rx="20" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <Folge ab={0.6}>
        <rect x={START} y={BALKEN_Y - 20} width={AUFBAU_ENDE - START} height="40" rx="20" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        <Unterzeile x={(START + AUFBAU_ENDE) / 2} y={BALKEN_Y - 44} anker="middle">
          Aufbau
        </Unterzeile>
      </Folge>
      {SPRITZEN.map((x, i) => (
        <Folge key={x} ab={1.2 + i * 0.25}>
          <circle cx={x} cy={BALKEN_Y} r="9" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </Folge>
      ))}
      <Unterzeile x={(SPRITZEN[0] + SPRITZEN[SPRITZEN.length - 1]) / 2} y={BALKEN_Y - 44} anker="middle">
        alle 4 bis 6 Wochen
      </Unterzeile>
      <path d={`M${START} ${BALKEN_Y + 44} L${START} ${BALKEN_Y + 56} L${ENDE} ${BALKEN_Y + 56} L${ENDE} ${BALKEN_Y + 44}`} {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Etikett x={(START + ENDE) / 2} y={BALKEN_Y + 100} anker="middle">
        3 bis 5 Jahre
      </Etikett>

      {/* Schutz */}
      <Folge ab={4.2}>
        <path d="M630 410 L680 428 L680 470 Q680 514 630 534 Q580 514 580 470 L580 428 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M608 472 L624 488 L654 454" fill="none" stroke={F.linie} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={630} y={580} anker="middle" farbe={F.linie}>
          Schutz
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
