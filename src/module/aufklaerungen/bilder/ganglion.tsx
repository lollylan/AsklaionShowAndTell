import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Hand und Unterarm von der Seite, Handrücken oben; über dem Handgelenk das Überbein. */
export default function Ganglion() {
  return (
    <Zeichnung titel="Unterarm und Hand von der Seite, der Handrücken zeigt nach oben. Über dem Handgelenk sitzt ein rundes Überbein, eine pralle Zyste mit zäher Flüssigkeit, die über einen dünnen Stiel mit dem Gelenk verbunden ist">
      <path
        d="M30 310 L300 304 C340 300 380 290 420 292 L640 316 C680 320 680 372 640 378 L440 400 C390 410 340 410 300 408 L30 404 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      {/* Knochen: Unterarm, Handwurzel, Mittelhand */}
      <path d="M40 332 L300 330 M40 382 L300 384" stroke={F.leise} strokeWidth="10" strokeLinecap="round" />
      {[322, 352, 382].map((x) => (
        <circle key={x} cx={x} cy={358} r="13" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      ))}
      <path d="M406 340 L620 336 M406 372 L620 360" stroke={F.leise} strokeWidth="8" strokeLinecap="round" />

      <Folge ab={0.8}>
        <path d="M352 344 L346 296" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        <g className="ganglion-zyste-form">
          <ellipse cx="342" cy="262" rx="54" ry="40" fill={F.leise} stroke={F.linie} strokeWidth="4" />
        </g>
        <Etikett x={342} y={150} anker="middle">
          Überbein
        </Etikett>
        <Unterzeile x={342} y={184} anker="middle">
          zähe, klare Flüssigkeit
        </Unterzeile>
        <Zeiger von={[480, 500]} nach={[350, 320]} />
        <Unterzeile x={420} y={530}>
          Stiel zum Gelenk
        </Unterzeile>
      </Folge>

      <Unterzeile x={40} y={460}>
        Unterarm
      </Unterzeile>
      <Unterzeile x={680} y={460} anker="end">
        Hand
      </Unterzeile>
      <Etikett x={360} y={630} anker="middle">
        kein Knochen
      </Etikett>
      <Unterzeile x={360} y={664} anker="middle">
        sondern eine Zyste
      </Unterzeile>
    </Zeichnung>
  );
}
