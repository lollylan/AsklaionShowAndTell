import { Etikett, F, Fluss, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Kopf im Profil, Blick nach links (gleiche Form wie in schlafapnoe.tsx). */
const KOPF =
  'M150 420 L150 348 C130 338 120 334 104 332 C76 334 58 318 60 292 C56 284 50 276 52 268 ' +
  'L64 256 L50 244 C48 232 56 224 58 216 L30 206 C40 186 56 168 62 150 ' +
  'C54 110 66 70 100 46 C150 10 240 24 268 84 C296 150 286 250 250 300 L250 420 Z';
const ATEMWEG = 'M66 198 C115 184 170 180 195 205 C212 225 205 300 205 420';
const LUFTWEG = 'M30 204 L66 198 C115 184 170 180 195 205 C212 225 205 300 205 410';

/** Schlafender Kopf im Schnitt: Der Atemweg ist eng, aber offen; das Gaumensegel flattert im Luftstrom. */
export default function Schnarchen() {
  return (
    <Zeichnung titel="Kopf eines Schlafenden im Schnitt von der Seite. Die Luft strömt durch Nase und Rachen in den Hals. Der Atemweg ist eng, aber offen. Das Gaumensegel hinter dem Gaumen flattert im Luftstrom, daraus entsteht das Schnarchgeräusch">
      <Etikett x={360} y={60} anker="middle">
        Einfaches Schnarchen
      </Etikett>
      <Unterzeile x={360} y={94} anker="middle">
        Der Atemweg ist eng, bleibt aber offen
      </Unterzeile>

      <g transform="translate(140 120) scale(1.2)">
        <path d={KOPF} {...KONTUR} fill={F.petrolDunkel} />
        <path d="M96 150 q13 9 26 0" {...KONTUR} stroke={F.leise} />
        <path d={ATEMWEG} fill="none" stroke={F.linie} strokeWidth="30" />
        <path d={ATEMWEG} fill="none" stroke={F.tief} strokeWidth="22" />
        {/* harter Gaumen */}
        <path d="M76 236 L150 233" fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" />
        {/* Zunge liegt etwas weiter hinten als im Wachen, lässt aber einen Spalt */}
        <path
          d="M80 268 C102 248 166 246 186 270 C198 292 180 316 146 318 C112 320 88 306 80 268 Z"
          fill={F.petrolHell}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <Pfeil d="M6 208 L66 198 C115 184 170 180 195 205 C212 225 205 300 205 392" />
        <Fluss d={LUFTWEG} dauer={1.1} />
        {/* Gaumensegel mit Zäpfchen: flattert */}
        <path
          className="schnarchen-gaumen"
          d="M150 233 C170 236 186 246 190 268"
          fill="none"
          stroke={F.kupfer}
          strokeWidth="13"
          strokeLinecap="round"
        />
        {/* Schall vor dem Mund */}
        <g className="schnarchen-schall" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round">
          <path d="M34 242 q-10 14 0 28" />
          <path d="M18 232 q-18 24 0 48" />
          <path d="M2 222 q-26 34 0 68" />
        </g>
      </g>

      <Zeiger von={[100, 330]} nach={[156, 400]} />
      <Etikett x={30} y={318} farbe={F.kupferHell}>
        Geräusch
      </Etikett>

      <Zeiger von={[566, 372]} nach={[360, 420]} />
      <Etikett x={700} y={350} anker="end" farbe={F.kupferHell}>
        Gaumensegel
      </Etikett>
      <Unterzeile x={700} y={380} anker="end">
        flattert
      </Unterzeile>

      <Zeiger von={[110, 572]} nach={[290, 470]} />
      <Etikett x={30} y={600}>
        Zunge
      </Etikett>

      <Zeiger von={[566, 592]} nach={[387, 560]} />
      <Etikett x={700} y={600} anker="end">
        Atemweg
      </Etikett>
      <Unterzeile x={700} y={630} anker="end">
        eng, aber offen
      </Unterzeile>
    </Zeichnung>
  );
}
