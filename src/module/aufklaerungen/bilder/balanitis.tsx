import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Penisspitze im Längsprofil (Blick von der Seite), Mitte bei (0, c). */
function Glied({ c, entzuendet }: { c: number; entzuendet: boolean }) {
  return (
    <g>
      {/* Schaft, links offen */}
      <rect x="90" y={c - 52} width="320" height="104" fill={F.petrol} />
      <path d={`M90 ${c - 52} L410 ${c - 52} M90 ${c + 52} L410 ${c + 52}`} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {/* Eichel */}
      <path
        d={`M420 ${c - 58} C540 ${c - 68} 596 ${c - 44} 596 ${c} C596 ${c + 44} 540 ${c + 68} 420 ${c + 58} Z`}
        fill={entzuendet ? F.kupfer : F.petrolHell}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d={`M596 ${c} L580 ${c}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      {/* Vorhaut über dem Rand der Eichel */}
      <path
        d={`M380 ${c - 52} L466 ${c - (entzuendet ? 72 : 62)} Q${entzuendet ? 486 : 478} ${c} 466 ${c + (entzuendet ? 72 : 62)} L380 ${c + 52} Z`}
        fill={entzuendet ? F.kupferHell : F.petrol}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Vergleich: gesunde Eichel oben, entzündete Eichel mit Belag und geschwollener Vorhaut unten. */
export default function Balanitis() {
  return (
    <Zeichnung titel="Seitenansicht der Penisspitze, oben gesund: Eichel und Vorhaut in ruhigen Farben. Unten entzündet: die Eichel ist gerötet, die Vorhaut geschwollen, auf der Eichel liegt weißlicher Belag">
      <Etikett x={90} y={90}>
        gesund
      </Etikett>
      <Glied c={190} entzuendet={false} />
      <Etikett x={600} y={92} anker="middle">
        Eichel
      </Etikett>
      <Zeiger von={[580, 104]} nach={[540, 160]} />
      <Unterzeile x={300} y={290} anker="middle">
        Vorhaut
      </Unterzeile>
      <Zeiger von={[340, 276]} nach={[420, 230]} />

      <Folge ab={0.8}>
        <Etikett x={90} y={400} farbe={F.kupferHell}>
          entzündet
        </Etikett>
        <Glied c={510} entzuendet />
        {/* weißlicher Belag */}
        {[
          [506, 482, 9, 5],
          [530, 500, 7, 4],
          [512, 528, 10, 5],
          [548, 520, 6, 4],
        ].map(([x, y, rx, ry]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={rx} ry={ry} fill={F.creme} />
        ))}
      </Folge>

      <Folge ab={1.8}>
        <Unterzeile x={640} y={420} anker="end" farbe={F.kupferHell}>
          gerötet
        </Unterzeile>
        <Zeiger von={[600, 428]} nach={[560, 470]} />
        <Unterzeile x={640} y={650} anker="end">
          weißlicher Belag
        </Unterzeile>
        <Zeiger von={[560, 628]} nach={[514, 532]} />
        <Unterzeile x={300} y={630} anker="middle">
          Vorhaut geschwollen
        </Unterzeile>
        <Zeiger von={[360, 610]} nach={[440, 560]} />
      </Folge>
    </Zeichnung>
  );
}
