import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Rumpf } from './haut-flecken-teile';

/** Flecken am Oberkörper (x, y, r, hell?) in Bildkoordinaten, in drei Gruppen. */
const FLECKEN: [number, number, number, boolean][][] = [
  [
    [200, 318, 16, true],
    [226, 336, 12, true],
    [300, 312, 18, true],
    [152, 320, 13, true],
    [282, 372, 14, false],
  ],
  [
    [334, 356, 15, true],
    [176, 380, 17, true],
    [258, 410, 12, true],
    [184, 426, 14, false],
    [322, 426, 18, false],
    [346, 330, 11, true],
  ],
  [
    [292, 456, 16, true],
    [306, 470, 12, true],
    [212, 462, 13, true],
    [240, 500, 15, true],
    [350, 482, 12, false],
    [200, 524, 11, false],
  ],
];

/** Oberkörper mit vielen kleinen hellen und bräunlichen Flecken, daneben eine Lupe auf die feinen Schuppen. */
export default function Kleiepilz() {
  return (
    <Zeichnung titel="Oberkörper mit vielen kleinen, scharf begrenzten Flecken an Brust und Schultern, teils hell, teils bräunlich, manche fließen zusammen. Eine Lupe zeigt einen hellen Fleck mit feinen, kleieartigen Schuppen">
      <g transform="translate(250 400)">
        <Rumpf id="kleiepilz-rumpf">
          <g transform="translate(-250 -400)">
            {FLECKEN.map((gruppe, i) => (
              <Folge key={i} ab={0.5 + i * 0.7}>
                {gruppe.map(([x, y, r, hell]) => (
                  <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={hell ? F.creme : F.kupfer} opacity={hell ? 0.55 : 0.85} />
                ))}
              </Folge>
            ))}
          </g>
        </Rumpf>
      </g>

      {/* Lupe */}
      <Folge ab={2.6}>
        <line x1="306" y1="312" x2="492" y2="268" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
        <circle cx="570" cy="250" r="88" fill={F.petrol} />
        <circle cx="560" cy="256" r="52" fill={F.creme} opacity="0.55" />
        <g stroke={F.creme} strokeWidth="3" strokeLinecap="round">
          <path d="M530 236 L540 230 M552 250 L564 246 M574 230 L584 226 M540 272 L550 268 M566 280 L578 276 M584 258 L594 254" />
        </g>
        <circle cx="570" cy="250" r="88" {...KONTUR} />
        <line x1="632" y1="312" x2="676" y2="356" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      </Folge>

      <Etikett x={570} y={120} anker="middle">
        fein schuppend
      </Etikett>

      <Etikett x={450} y={440}>
        helle Flecken
      </Etikett>
      <Zeiger von={[442, 432]} nach={[346, 360]} />

      <Etikett x={450} y={520} farbe={F.kupferHell}>
        oder bräunlich
      </Etikett>
      <Zeiger von={[442, 512]} nach={[360, 482]} />

      <Unterzeile x={450} y={600}>
        Brust, Rücken,
      </Unterzeile>
      <Unterzeile x={450} y={628}>
        Schultern
      </Unterzeile>
    </Zeichnung>
  );
}
