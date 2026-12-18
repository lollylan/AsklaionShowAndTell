import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const Y = 520;

/** Ein normaler Herzschlag ab x (P-Welle, QRS-Zacke, T-Welle), 130 breit; `hoch` = Spitze der Zacke. */
function schlag(x: number, hoch = 430) {
  return `H${x} Q${x + 15} ${Y - 20} ${x + 30} ${Y} H${x + 45} L${x + 52} ${Y + 12} L${x + 62} ${hoch} L${x + 72} ${Y + 20} L${x + 80} ${Y} Q${x + 105} ${Y - 30} ${x + 130} ${Y} `;
}

/** Der Extraschlag: kommt zu früh, ohne P-Welle, breit und verformt. */
const EXTRA = `M350 ${Y} L362 410 L384 590 L404 ${Y} Q430 ${Y + 28} 456 ${Y}`;
const STREIFEN = `M40 ${Y} ${schlag(60)}${schlag(220)}${EXTRA.replace('M350 520', 'H350')} ${schlag(540, 400)}H690`;

const HERZ = 'M0 60 C-80 10 -110 -36 -86 -72 C-62 -106 -14 -96 0 -56 C14 -96 62 -106 86 -72 C110 -36 80 10 0 60 Z';

/** Herzstolpern: das Herz schlägt mit einem Stolperer, darunter die Herzstromkurve mit Extraschlag und Pause. */
export default function Extrasystolen() {
  return (
    <Zeichnung titel="Oben ein Herz, das gleichmäßig schlägt und dann einmal stolpert. Darunter die Herzstromkurve: zwei regelmäßige Schläge, dann ein Extraschlag, der zu früh kommt und anders aussieht, danach eine Pause und ein kräftiger Schlag">
      <g transform="translate(360 200) scale(1.3)">
        <g className="extrasystolen-herz-form">
          <path d={HERZ} {...KONTUR} fill={F.petrolHell} />
          <path d="M-40 -60 Q-58 -40 -50 -16" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        </g>
      </g>

      <Wachsen d={STREIFEN} farbe={F.linie} breite={4} ab={0.4} dauer={3} />
      <Folge ab={1.9} von={0} dauer={0.6}>
        <path d={EXTRA} {...KONTUR} stroke={F.kupfer} strokeWidth="6" />
        <Etikett x={380} y={384} anker="middle" farbe={F.kupferHell}>
          Extraschlag
        </Etikett>
      </Folge>
      <Folge ab={0.8}>
        <Unterzeile x={190} y={624} anker="middle">
          regelmäßig
        </Unterzeile>
      </Folge>
      <Folge ab={2.6}>
        <path d={`M464 586 V598 H536 V586`} fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <Unterzeile x={500} y={634} anker="middle">
          Pause
        </Unterzeile>
      </Folge>
      <Folge ab={3.3}>
        <Unterzeile x={604} y={376} anker="middle">
          kräftiger Schlag
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
