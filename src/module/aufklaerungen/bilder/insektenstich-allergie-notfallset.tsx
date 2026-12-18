import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Autoinjektor } from './seele-weitere-teile';

const STICH_Y = 440;

/**
 * Oben das Notfallset (zwei Autoinjektoren, Saft und Tabletten). Unten die Anwendung: Der
 * Autoinjektor wird außen seitlich in den Oberschenkel gedrückt, auch durch die Hose, einige
 * Sekunden gehalten; danach 112.
 */
export default function InsektenstichAllergieNotfallset() {
  return (
    <Zeichnung titel="Oben das Notfallset: zwei Adrenalin-Autoinjektoren, eine Flasche mit Saft gegen Allergie und Kortisontabletten. Unten ein Oberschenkel in Hosen von vorn; der Autoinjektor wird von außen seitlich in den Oberschenkel gedrückt, auch durch die Hose, und einige Sekunden gehalten. Hervorgehoben: dann 112 rufen">
      {/* Notfallset */}
      <g transform="translate(180 84)">
        <Autoinjektor />
      </g>
      <g transform="translate(180 144)">
        <Autoinjektor />
      </g>
      <g transform="translate(360 112)">
        <rect x="-22" y="-28" width="44" height="66" rx="10" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <rect x="-12" y="-46" width="24" height="18" rx="4" fill={F.leise} stroke={F.linie} strokeWidth="3" />
        <rect x="-16" y="-4" width="32" height="22" rx="3" fill={F.creme} />
      </g>
      <g transform="translate(470 112)">
        <rect x="-44" y="-30" width="88" height="60" rx="8" fill={F.leise} stroke={F.linie} strokeWidth="4" />
        {[-24, 0, 24].map((x) =>
          [-12, 12].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill={F.creme} stroke={F.petrolDunkel} strokeWidth="2" />),
        )}
      </g>
      <Unterzeile x={360} y={222} anker="middle">
        Adrenalin, Mittel gegen Allergie, Kortison
      </Unterzeile>
      <line x1="40" y1="262" x2="680" y2="262" stroke={F.leise} strokeWidth="2" opacity="0.5" />

      {/* Oberschenkel in Hosen, von vorn; außen ist links */}
      <path d="M250 300 L430 300 L414 690 L288 690 Z" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M340 324 L346 690" stroke={F.leise} strokeWidth="2" strokeDasharray="10 8" />
      <rect x="244" y="292" width="192" height="32" rx="6" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <rect x="276" y="296" width="14" height="24" rx="3" fill="none" stroke={F.leise} strokeWidth="3" />
      {/* Zielpunkt */}
      <Folge ab={1.8}>
        <circle cx="268" cy={STICH_Y} r="24" fill="none" stroke={F.kupfer} strokeWidth="5" />
      </Folge>
      {/* Autoinjektor drückt von außen */}
      <g className="insektenstich-allergie-notfallset-pen">
        <g transform={`translate(182 ${STICH_Y})`}>
          <Autoinjektor kappe={false} />
        </g>
      </g>

      <Folge ab={0.6}>
        <Etikett x={460} y={392}>
          außen am
        </Etikett>
        <Etikett x={460} y={424}>
          Oberschenkel
        </Etikett>
        <Unterzeile x={460} y={460}>
          auch durch die Hose
        </Unterzeile>
      </Folge>
      <Folge ab={2.4}>
        <Unterzeile x={460} y={530}>
          einige Sekunden halten
        </Unterzeile>
      </Folge>
      <Folge ab={3.2}>
        <Etikett x={460} y={600} farbe={F.kupferHell}>
          dann 112 rufen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
