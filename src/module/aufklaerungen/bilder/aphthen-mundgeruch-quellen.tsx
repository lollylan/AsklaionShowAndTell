import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Kopf im Profil (Blick nach links), Umriss wie in schlafapnoe.tsx. */
const KOPF =
  'M150 420 L150 348 C130 338 120 334 104 332 C76 334 58 318 60 292 C56 284 50 276 52 268 ' +
  'L64 256 L50 244 C48 232 56 224 58 216 L30 206 C40 186 56 168 62 150 ' +
  'C54 110 66 70 100 46 C150 10 240 24 268 84 C296 150 286 250 250 300 L250 420 Z';
const ATEMWEG = 'M66 198 C115 184 170 180 195 205 C212 225 205 300 205 420';
const ZUNGE = 'M78 268 C100 246 160 246 175 274 C185 296 170 314 140 316 C110 318 86 306 78 268 Z';

/** Woher Mundgeruch kommt: meist Zungenbelag und Zahnfleisch, selten Nase, Mandeln, Magen. */
export default function AphthenMundgeruchQuellen() {
  return (
    <Zeichnung titel="Kopf im Schnitt von der Seite: Die häufigste Quelle für Mundgeruch ist der Belag auf dem hinteren Zungenrücken, dazu Zähne und Zahnfleisch. Selten kommt er aus Nase, Mandeln oder Magen">
      <g transform="translate(10 100) scale(1.3)">
        <path d={KOPF} {...KONTUR} fill={F.petrolDunkel} />
        <path d="M96 150 q13 -9 26 0" {...KONTUR} stroke={F.leise} />
        <path d={ATEMWEG} fill="none" stroke={F.linie} strokeWidth="30" />
        <path d={ATEMWEG} fill="none" stroke={F.tief} strokeWidth="22" />
        <path d="M76 236 L150 233" fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
        <path d="M150 233 C165 234 176 242 180 256" fill="none" stroke={F.petrolHell} strokeWidth="12" strokeLinecap="round" />
        {/* Zähne vorn */}
        <rect x="64" y="238" width="11" height="18" rx="3" fill={F.creme} />
        <rect x="66" y="264" width="11" height="18" rx="3" fill={F.creme} />
        <path d={ZUNGE} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        {/* Belag auf dem hinteren Zungenrücken */}
        <g className="aphthen-mundgeruch-quellen-belag">
          <path d="M126 254 C148 250 166 258 175 274" fill="none" stroke={F.kupfer} strokeWidth="9" strokeLinecap="round" />
        </g>
        {/* Mandel */}
        <ellipse cx="196" cy="252" rx="6" ry="10" fill={F.petrol} stroke={F.leise} strokeWidth="2" />
      </g>

      {/* Geruch steigt aus dem Mund */}
      <Folge ab={1.2}>
        <path d="M60 470 Q40 450 54 432 Q68 414 48 396" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        <path d="M34 490 Q14 470 28 452 Q42 434 22 416" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      </Folge>

      <Etikett x={40} y={70}>
        Meist aus dem Mund
      </Etikett>

      <Folge ab={0.6}>
        <Etikett x={420} y={300} farbe={F.kupferHell}>
          Zungenbelag
        </Etikett>
        <Unterzeile x={420} y={332}>
          häufigste Quelle
        </Unterzeile>
        <Zeiger von={[412, 312]} nach={[214, 434]} />
      </Folge>

      <Folge ab={1.6}>
        <Etikett x={420} y={440}>
          Zahnfleisch
        </Etikett>
        <Unterzeile x={420} y={472}>
          und Zahnzwischenräume
        </Unterzeile>
        <Zeiger von={[412, 450]} nach={[104, 448]} />
      </Folge>

      <Folge ab={2.4}>
        <Unterzeile x={420} y={580}>
          selten: Nase,
        </Unterzeile>
        <Unterzeile x={420} y={608}>
          Mandeln, Magen
        </Unterzeile>
        <Pfeil d="M276 560 L276 650" farbe={F.leise} breite={4} />
      </Folge>
    </Zeichnung>
  );
}
