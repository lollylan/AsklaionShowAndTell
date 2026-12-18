import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const BEIN =
  'M215 40 C200 140 196 220 214 320 C230 400 250 450 252 500 C236 545 214 585 212 622 L406 622 C404 585 364 545 348 500 C350 450 370 400 386 320 C404 220 400 140 385 40';
const ZEHEN: [number, number, number, number][] = [
  [238, 640, 26, 30],
  [281, 642, 17, 24],
  [316, 642, 16, 22],
  [349, 640, 15, 20],
  [381, 634, 14, 18],
];
const ROETUNG =
  'M244 214 L270 204 L284 220 L306 200 L326 218 L352 206 L362 232 L380 252 L370 280 L384 310 L370 342 L376 372 L352 384 L340 412 L312 400 L292 420 L270 398 L246 404 L240 374 L226 346 L236 316 L222 284 L238 258 Z';

/** Unterschenkel von vorn mit scharf begrenzter Rötung, Stiftrand und Eintrittspforte zwischen den Zehen. */
export default function Erysipel() {
  return (
    <Zeichnung titel="Unterschenkel und Fuß von vorn. Am Unterschenkel eine scharf begrenzte, kräftige Rötung, mit einem Stift umrandet. Zwischen den ersten beiden Zehen ein kleiner Riss als Eintrittspforte. Links ein Thermometer: oft Fieber">
      <defs>
        <clipPath id="erysipel-bein">
          <path d={BEIN} />
        </clipPath>
      </defs>
      {ZEHEN.map(([cx, cy, rx, ry]) => (
        <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      ))}
      <path d={BEIN} fill={F.petrol} />
      <g clipPath="url(#erysipel-bein)">
        <g className="erysipel-rot-form">
          <path d={ROETUNG} transform="translate(303 312) scale(0.8 0.95) translate(-303 -312)" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>
      <path d={BEIN} fill="none" stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />

      {/* Stiftrand */}
      <Folge ab={2.2}>
        <path
          d={ROETUNG}
          transform="translate(303 312) scale(0.92 1.08) translate(-303 -312)"
          fill="none"
          stroke={F.creme}
          strokeWidth="3.5"
          strokeDasharray="9 8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Folge>

      {/* Eintrittspforte */}
      <path d="M262 622 L266 634 L260 644 L265 656" fill="none" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />

      {/* Fieber */}
      <Folge ab={1.2}>
        <rect x="80" y="96" width="28" height="150" rx="14" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <rect x="87" y="140" width="14" height="110" rx="7" fill={F.kupfer} />
        <circle cx="94" cy="262" r="24" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <Etikett x={94} y={330} anker="middle" farbe={F.kupferHell}>
          oft Fieber
        </Etikett>
      </Folge>

      <Etikett x={440} y={262}>
        Rötung
      </Etikett>
      <Unterzeile x={440} y={292}>
        scharf begrenzt, warm
      </Unterzeile>
      <Zeiger von={[434, 274]} nach={[340, 300]} />

      <Folge ab={2.2}>
        <Etikett x={440} y={438}>
          Stiftstrich
        </Etikett>
        <Unterzeile x={440} y={468}>
          zeigt den Verlauf
        </Unterzeile>
        <Zeiger von={[434, 448]} nach={[360, 426]} />
      </Folge>

      <Etikett x={440} y={590}>
        Eintrittspforte
      </Etikett>
      <Unterzeile x={440} y={620}>
        Riss, z. B. Fußpilz
      </Unterzeile>
      <Zeiger von={[434, 600]} nach={[266, 636]} />
    </Zeichnung>
  );
}
