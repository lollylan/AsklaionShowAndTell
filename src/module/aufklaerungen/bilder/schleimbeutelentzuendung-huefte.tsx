import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Hüfte von vorn: Becken, Oberschenkelknochen mit Rollhügel, außen darüber der entzündete Schleimbeutel. */
export default function SchleimbeutelentzuendungHuefte() {
  return (
    <Zeichnung titel="Rechte Hüfte von vorn: Beckenschaufel, Hüftgelenk und Oberschenkelknochen. Außen am großen Rollhügel liegt der entzündete Schleimbeutel; Striche außen an der Hüfte zeigen, dass es seitlich schmerzt">
      {/* Körperumriss */}
      <path d="M430 70 Q480 200 518 320 Q540 400 504 520 L478 680" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      {/* Beckenschaufel mit Pfanne */}
      <path
        d="M80 140 Q210 70 380 120 Q400 190 360 250 Q320 290 300 300 Q280 270 250 268 Q210 270 196 310 L150 360 Q100 300 80 140 Z"
        {...KONTUR}
        fill={F.creme}
      />
      {/* Oberschenkelknochen: Kopf in der Pfanne, Hals, großer Rollhügel, Schaft */}
      <circle cx="248" cy="322" r="44" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path
        d="M262 290 L336 330 Q372 306 412 324 Q444 346 432 398 Q418 430 404 452 L394 660 L334 660 L340 446 Q300 410 236 362 Z"
        {...KONTUR}
        fill={F.creme}
      />
      <path d="M262 292 Q252 330 236 360" fill="none" stroke={F.creme} strokeWidth="8" />

      {/* Schleimbeutel */}
      <g className="schleimbeutelentzuendung-huefte-beutel-form">
        <ellipse cx="446" cy="372" rx="17" ry="50" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </g>

      {/* Schmerz außen */}
      <Folge ab={1.6}>
        <g className="schleimbeutelentzuendung-huefte-schmerz">
          <path d="M548 330 L600 312 M556 376 L612 376 M548 422 L600 440" {...KONTUR} stroke={F.kupfer} strokeWidth="6" />
        </g>
      </Folge>

      <Etikett x={700} y={190} anker="end" farbe={F.kupferHell}>
        Schleimbeutel
      </Etikett>
      <Unterzeile x={700} y={222} anker="end">
        entzündet
      </Unterzeile>
      <Zeiger von={[600, 236]} nach={[452, 326]} />
      <Unterzeile x={690} y={496} anker="end">
        Schmerz außen
      </Unterzeile>
      <Unterzeile x={150} y={500} anker="middle">
        Rollhügel
      </Unterzeile>
      <Zeiger von={[196, 492]} nach={[390, 410]} />
    </Zeichnung>
  );
}
