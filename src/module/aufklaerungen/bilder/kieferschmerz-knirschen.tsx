import { Etikett, F, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Kopf im Profil, Blick nach links (gleiche Form wie in schlafapnoe.tsx). */
const KOPF =
  'M150 420 L150 348 C130 338 120 334 104 332 C76 334 58 318 60 292 C56 284 50 276 52 268 ' +
  'L64 256 L50 244 C48 232 56 224 58 216 L30 206 C40 186 56 168 62 150 ' +
  'C54 110 66 70 100 46 C150 10 240 24 268 84 C296 150 286 250 250 300 L250 420 Z';

/** Kopf von der Seite mit Unterkiefer, Kiefergelenk vor dem Ohr, Kaumuskel und Schläfenmuskel. */
export default function KieferschmerzKnirschen() {
  return (
    <Zeichnung titel="Kopf von der Seite. Der Unterkiefer hängt vor dem Ohr im Kiefergelenk. Darüber liegt fächerförmig der Schläfenmuskel, an der Wange der Kaumuskel. Pressen und Knirschen überlasten Muskeln und Gelenk und nutzen die Zähne ab">
      <g transform="translate(130 70) scale(1.2)">
        <path d={KOPF} {...KONTUR} fill={F.petrolDunkel} />
        <path d="M96 150 q13 -9 26 0" {...KONTUR} stroke={F.leise} />

        {/* Schläfenmuskel: Fächer von der Schläfe zum Unterkiefer */}
        <path
          d="M168 222 C120 200 112 130 150 96 C190 66 250 86 256 140 C258 180 232 214 204 224 Z"
          fill={F.petrolHell}
          fillOpacity="0.55"
          stroke={F.linie}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <g stroke={F.linie} strokeWidth="2" strokeLinecap="round" opacity="0.6">
          <path d="M184 216 L150 120 M188 216 L186 92 M192 216 L224 104 M196 218 L248 150" />
        </g>

        {/* Unterkiefer */}
        <path
          d="M70 270 L150 270 L168 262 L182 226 C186 212 204 212 208 226 L212 312 C170 332 110 336 78 326 C66 312 64 290 70 270 Z"
          fill={F.petrol}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Zähne */}
        <g fill={F.creme}>
          {[72, 88, 104, 120, 136].map((x) => (
            <g key={x}>
              <rect x={x} y="244" width="13" height="12" rx="3" />
              <rect x={x} y="258" width="13" height="12" rx="3" />
            </g>
          ))}
        </g>

        {/* Kaumuskel an der Wange */}
        <path
          d="M150 232 L190 228 L206 312 L172 322 Z"
          fill={F.kupfer}
          fillOpacity="0.8"
          stroke={F.linie}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M162 238 L182 312 M174 234 L194 308" stroke={F.linie} strokeWidth="2" opacity="0.6" />

        {/* Kiefergelenk vor dem Ohr */}
        <circle className="kieferschmerz-knirschen-ring-form" cx="195" cy="216" r="24" fill="none" stroke={F.kupferHell} strokeWidth="3" />
        <circle cx="195" cy="216" r="11" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
        {/* Ohr */}
        <path d="M226 190 C250 184 254 226 230 232" {...KONTUR} />
      </g>

      <Zeiger von={[560, 190]} nach={[376, 200]} />
      <Etikett x={700} y={170} anker="end">
        Schläfenmuskel
      </Etikett>

      <Zeiger von={[536, 350]} nach={[378, 330]} />
      <Etikett x={700} y={360} anker="end" farbe={F.kupferHell}>
        Kiefergelenk
      </Etikett>
      <Unterzeile x={700} y={390} anker="end">
        vor dem Ohr
      </Unterzeile>

      <Zeiger von={[560, 512]} nach={[352, 400]} />
      <Etikett x={700} y={540} anker="end" farbe={F.kupferHell}>
        Kaumuskel
      </Etikett>

      <Zeiger von={[100, 470]} nach={[240, 378]} />
      <Etikett x={30} y={500}>
        Zähne
      </Etikett>
      <Unterzeile x={30} y={530}>
        nutzen sich ab
      </Unterzeile>

      <Unterzeile x={360} y={640} anker="middle">
        Pressen und Knirschen überlasten
      </Unterzeile>
      <Unterzeile x={360} y={670} anker="middle">
        Muskeln und Gelenk
      </Unterzeile>
    </Zeichnung>
  );
}
