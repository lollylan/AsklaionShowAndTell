import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Bein von der Seite (Knie vorn links), dahinter in der Kniekehle die Zyste. */
export default function BakerZyste() {
  return (
    <Zeichnung titel="Ein Knie von der Seite, vorn die Kniescheibe. Hinten in der Kniekehle wölbt sich eine prall gefüllte Zyste vor, die über einen schmalen Gang mit dem Kniegelenk verbunden ist und Gelenkflüssigkeit enthält">
      {/* Bein */}
      <path
        d="M262 40 L440 40 C450 160 462 262 470 330 C478 384 462 420 440 452 C430 540 422 620 420 690 L300 690 C300 600 292 520 282 452 C260 420 248 382 254 330 C256 250 258 150 262 40 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      {/* Knochen */}
      <path d="M330 40 L384 40 L388 300 C414 318 412 346 384 352 L330 352 C304 346 302 318 328 300 Z" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <path d="M320 376 L398 376 C410 390 400 402 388 412 L382 690 L338 690 L332 412 C320 402 310 390 320 376 Z" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <ellipse cx="256" cy="348" rx="22" ry="40" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />

      <Folge ab={0.8}>
        <path d="M400 362 L462 372" stroke={F.leise} strokeWidth="8" strokeLinecap="round" />
        <g className="baker-zyste-zyste-form">
          <ellipse cx="482" cy="388" rx="44" ry="66" fill={F.leise} stroke={F.linie} strokeWidth="4" />
        </g>
        <Zeiger von={[560, 250]} nach={[500, 340]} />
        <Etikett x={540} y={200}>
          Zyste
        </Etikett>
        <Unterzeile x={540} y={234}>
          Gelenkflüssigkeit
        </Unterzeile>
      </Folge>

      <Etikett x={40} y={260}>
        Knie-
      </Etikett>
      <Etikett x={40} y={292}>
        scheibe
      </Etikett>
      <Zeiger von={[150, 300]} nach={[236, 336]} />
      <Unterzeile x={680} y={520} anker="end">
        Kniekehle
      </Unterzeile>
      <Zeiger von={[600, 508]} nach={[470, 446]} />
    </Zeichnung>
  );
}
