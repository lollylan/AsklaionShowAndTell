import { Etikett, F, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Unterbauch und Oberschenkel von vorn: In der Leiste (im Bild links, also rechts am Körper)
// wölbt sich eine Beule vor. In Bewegung tritt sie langsam hervor und geht wieder zurück,
// wie beim Husten und Hinlegen.

/** Umriss von Unterbauch und Oberschenkeln; auch in leistenhernie-operation.tsx. */
export const RUMPF =
  'M220 80 C214 190 176 270 170 370 L178 600 L350 600 L356 500 Q360 470 364 500 L370 600 L542 600 L550 370 C544 270 506 190 500 80 Z';
const KONTUREN =
  'M220 80 C214 190 176 270 170 370 L178 600 M350 600 L356 500 Q360 470 364 500 L370 600 M542 600 L550 370 C544 270 506 190 500 80';
/** Leistenfalten von der Hüfte zum Schritt. */
export const LEISTEN = 'M196 320 Q280 400 352 478 M524 320 Q440 400 368 478';

export function Rumpf() {
  return (
    <g>
      <path d={RUMPF} fill={F.petrolDunkel} />
      <path d={KONTUREN} {...KONTUR} />
      <path d={LEISTEN} {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <path d="M350 200 Q360 212 370 200" {...KONTUR} stroke={F.leise} strokeWidth="3" />
    </g>
  );
}

export default function Leistenhernie() {
  return (
    <Zeichnung titel="Unterbauch und Oberschenkel von vorn: In einer Leiste wölbt sich eine weiche Beule vor, der Leistenbruch. Beim Husten tritt sie hervor, im Liegen verschwindet sie oft.">
      <Rumpf />

      <g className="leistenhernie-beule-form">
        <ellipse cx="286" cy="366" rx="46" ry="30" transform="rotate(40 286 366)" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="4" />
        <path d="M262 352 Q280 348 296 362" {...KONTUR} stroke={F.kupferHell} strokeWidth="3" />
      </g>

      <Unterzeile x={386} y={210}>
        Nabel
      </Unterzeile>

      <Etikett x={20} y={300} farbe={F.kupferHell}>
        Beule
      </Etikett>
      <Unterzeile x={20} y={330}>
        weich
      </Unterzeile>
      <Zeiger von={[104, 292]} nach={[262, 352]} />

      <Unterzeile x={610} y={420}>
        Leiste
      </Unterzeile>
      <Zeiger von={[602, 412]} nach={[450, 394]} />

      <Etikett x={360} y={658} anker="middle" farbe={F.kupferHell}>
        Tritt beim Husten hervor
      </Etikett>
      <Unterzeile x={360} y={690} anker="middle">
        im Liegen verschwindet sie oft
      </Unterzeile>
    </Zeichnung>
  );
}
