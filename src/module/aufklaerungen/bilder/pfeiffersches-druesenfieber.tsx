import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

/** Umriss der Milz um (0, 0), wie in milzruptur.tsx. */
const MILZ =
  'M-90 10 C-100 -50 -30 -80 30 -70 C90 -60 115 -10 100 40 C88 78 40 85 0 70 C-20 62 -25 45 -45 45 C-65 45 -85 45 -90 10 Z';

const KNOTEN: [number, number][] = [
  [211, 228],
  [289, 228],
  [205, 250],
  [295, 250],
];

/** Oberkörper von vorn mit den Zeichen des Pfeifferschen Drüsenfiebers; daneben der Blick in den Mund. */
export default function PfeifferschesDruesenfieber() {
  return (
    <Zeichnung titel="Oberkörper von vorn. Ein Thermometer zeigt Fieber. Am Hals sind die Lymphknoten geschwollen, im linken Oberbauch ist die Milz vergrößert. Rechts oben der Blick in den Mund: dicke Mandeln mit weißen Belägen. Unten: danach oft wochenlang müde">
      {/* Thermometer */}
      <rect x="62" y="56" width="32" height="140" rx="16" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <circle cx="78" cy="196" r="26" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <Wachsen d="M78 186 L78 76" farbe={F.kupfer} breite={14} dauer={1.6} ab={0.4} />
      <Unterzeile x={78} y={260} anker="middle" farbe={F.kupferHell}>
        Fieber
      </Unterzeile>

      {/* Rumpf, Hals, Kopf */}
      <path d="M110 300 Q110 272 150 264 L218 254 L282 254 L350 264 Q390 272 390 300 L390 690 L110 690 Z" {...KONTUR} fill={F.petrolDunkel} />
      <rect x="220" y="196" width="60" height="70" fill={F.petrol} />
      <path d="M220 200 L220 256 M280 200 L280 256" {...KONTUR} />
      <ellipse cx="250" cy="146" rx="64" ry="76" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <ellipse cx="250" cy="184" rx="16" ry="9" fill={F.tief} stroke={F.linie} strokeWidth="3" />

      {/* geschwollene Lymphknoten */}
      <g className="pfeiffersches-druesenfieber-knoten-form">
        {KNOTEN.map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="14" ry="11" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        ))}
      </g>

      {/* Leber, rechts im Körper = links im Bild */}
      <path d="M140 404 C150 380 230 384 252 404 C240 436 190 450 146 444 C132 436 132 418 140 404 Z" fill={F.petrol} stroke={F.leise} strokeWidth="3" />

      {/* Milz: gestrichelt die normale Größe, kupfern die vergrößerte */}
      <g className="pfeiffersches-druesenfieber-milz-form">
        <path d={MILZ} transform="translate(318 430) scale(0.62)" fill={F.kupfer} stroke={F.linie} strokeWidth="6" />
      </g>
      <path d={MILZ} transform="translate(330 418) scale(0.36)" fill="none" stroke={F.creme} strokeWidth="6" strokeDasharray="14 12" />

      {/* Blick in den Mund */}
      <Zeiger von={[452, 186]} nach={[268, 184]} />
      <clipPath id="pfeiffersches-druesenfieber-mund">
        <circle cx="560" cy="170" r="104" />
      </clipPath>
      <g clipPath="url(#pfeiffersches-druesenfieber-mund)">
        <circle cx="560" cy="170" r="104" fill={F.petrol} />
        <path d="M516 290 L516 164 C516 120 604 120 604 164 L604 290 Z" fill={F.tief} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M550 128 C549 162 552 178 560 181 C568 178 571 162 570 128 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        {[-1, 1].map((s) => (
          <g key={s}>
            <ellipse cx={560 + s * 46} cy="200" rx="26" ry="38" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
            {[
              [-6, -18, 6],
              [6, -2, 5],
              [-4, 14, 7],
              [6, 26, 4],
            ].map(([dx, dy, r]) => (
              <circle key={`${dx}-${dy}`} cx={560 + s * 46 + s * dx} cy={200 + dy} r={r} fill={F.creme} />
            ))}
          </g>
        ))}
        <path d="M456 242 C500 222 620 222 664 242 L664 290 L456 290 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      </g>
      <circle cx="560" cy="170" r="104" fill="none" stroke={F.linie} strokeWidth="4" />
      <Etikett x={560} y={318} anker="middle" farbe={F.kupferHell}>
        weiße Beläge
      </Etikett>
      <Unterzeile x={560} y={348} anker="middle">
        auf den Mandeln
      </Unterzeile>

      <Folge ab={1.4}>
        <Etikett x={430} y={420} farbe={F.kupferHell}>
          Lymphknoten
        </Etikett>
        <Zeiger von={[426, 412]} nach={[302, 254]} />
      </Folge>

      <Folge ab={2.6}>
        <Etikett x={430} y={530} farbe={F.kupferHell}>
          Milz vergrößert
        </Etikett>
        <Zeiger von={[426, 522]} nach={[352, 458]} />
      </Folge>

      <Folge ab={3.4}>
        <Unterzeile x={700} y={640} anker="end">
          danach oft wochenlang müde
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
