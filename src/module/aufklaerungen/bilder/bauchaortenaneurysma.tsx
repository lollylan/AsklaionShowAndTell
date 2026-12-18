import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Bauchschlagader als Schlauch: oben normal weit, unterhalb der Nieren die Aussackung. */
const LICHTUNG_OBEN = 'M245 70 L275 70 L275 300 L245 300 Z';
const SACK =
  'M245 296 C214 312 200 350 202 388 C204 432 222 462 246 474 L274 474 C298 462 316 432 318 388 C320 350 306 312 275 296 Z';
const WAND_LINKS = 'M245 296 C214 312 200 350 202 388 C204 432 222 462 246 474';
const WAND_RECHTS = 'M275 296 C306 312 320 350 318 388 C316 432 298 462 274 474';
/** Beckenschlagadern als Schläuche. */
const BECKEN = [
  'M246 500 C232 540 200 620 182 740',
  'M274 500 C288 540 320 620 338 740',
];

/** Rumpf von vorn mit Nieren und Bauchschlagader; unterhalb der Nieren eine Aussackung. */
export default function Bauchaortenaneurysma() {
  return (
    <Zeichnung titel="Bauch von vorn mit beiden Nieren und der großen Bauchschlagader: Oben ist die Schlagader normal weit, etwa zwei Zentimeter. Unterhalb der Nieren ist sie zu einer Aussackung erweitert, ab drei Zentimetern spricht man von einem Aneurysma. Sie kann reißen">
      {/* Umriss des Rumpfes */}
      <path d="M110 40 C100 180 96 300 112 420 C120 500 104 600 92 700" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <path d="M410 40 C420 180 424 300 408 420 C400 500 416 600 428 700" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      {/* Nieren mit ihren Schlagadern */}
      <path d="M245 250 L196 258 M275 250 L324 258" stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
      <path d="M150 196 C112 196 104 250 116 290 C128 330 168 326 178 300 C186 282 172 270 176 252 C180 232 192 196 150 196 Z" {...KONTUR} fill={F.petrolHell} />
      <path d="M370 196 C408 196 416 250 404 290 C392 330 352 326 342 300 C334 282 348 270 344 252 C340 232 328 196 370 196 Z" {...KONTUR} fill={F.petrolHell} />

      {/* Beckenschlagadern */}
      {BECKEN.map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke={F.linie} strokeWidth="28" strokeLinecap="round" />
          <path d={d} fill="none" stroke={F.petrolDunkel} strokeWidth="20" strokeLinecap="round" />
        </g>
      ))}
      {/* Schlagader: Lichtung, Aussackung (wächst in Bewegung), Wände */}
      <path d={LICHTUNG_OBEN} fill={F.petrolDunkel} />
      <g className="bauchaortenaneurysma-sack-form">
        <g className="bauchaortenaneurysma-puls-form">
          <path d={SACK} fill={F.kupfer} />
          <path d={WAND_LINKS} {...KONTUR} />
          <path d={WAND_RECHTS} {...KONTUR} />
        </g>
      </g>
      <path d="M245 70 L245 300 M275 70 L275 300" {...KONTUR} />
      <rect x="248" y="470" width="24" height="44" fill={F.petrolDunkel} />
      <path d="M246 474 L246 500 M274 474 L274 500" {...KONTUR} />

      {/* Blut fließt hinab in die Beine */}
      <Fluss d="M260 60 L260 506" farbe={F.creme} breite={6} dauer={1.2} />
      <Fluss d="M258 506 C240 556 210 630 194 700" farbe={F.creme} breite={5} dauer={1.2} />
      <Fluss d="M262 506 C280 556 310 630 326 700" farbe={F.creme} breite={5} dauer={1.2} />

      <Zeiger von={[440, 132]} nach={[278, 140]} />
      <Etikett x={452} y={132}>
        Bauchschlagader
      </Etikett>
      <Unterzeile x={452} y={164}>
        normal etwa 2 cm
      </Unterzeile>

      <Unterzeile x={148} y={360} anker="middle">
        Niere
      </Unterzeile>

      <Zeiger von={[440, 392]} nach={[320, 392]} />
      <Etikett x={452} y={392} farbe={F.kupferHell}>
        Aussackung
      </Etikett>
      <Unterzeile x={452} y={424}>
        Aneurysma, ab 3 cm
      </Unterzeile>
      <Etikett x={452} y={560} farbe={F.kupferHell}>
        Gefahr:
      </Etikett>
      <Unterzeile x={452} y={592}>
        sie kann reißen
      </Unterzeile>
    </Zeichnung>
  );
}
