import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const HERZ =
  'M0 -70 C-24 -128 -112 -122 -124 -40 C-134 44 -52 104 12 170 C84 104 152 36 136 -44 C122 -120 28 -128 0 -70 Z';

/** Ein Herz mit Muskelwand und Kammer, Mittelpunkt bei (x, y). */
function Herz({ x, y, krank = false }: { x: number; y: number; krank?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={HERZ} {...KONTUR} fill={F.petrolHell} />
      {/* Kammer */}
      <path d={HERZ} transform="translate(2 8) scale(0.56)" fill={F.tief} stroke={F.linie} strokeWidth="5" />
      {krank && (
        <Folge ab={1.0} von={0} dauer={2.4}>
          <g fill={F.kupfer} clipPath="url(#herzmuskelentzuendung-herz)">
            <ellipse cx="-94" cy="-18" rx="20" ry="44" transform="rotate(8 -94 -18)" />
            <ellipse cx="104" cy="-6" rx="20" ry="48" transform="rotate(-6 104 -6)" />
            <ellipse cx="-34" cy="96" rx="20" ry="40" transform="rotate(-46 -34 96)" />
            <ellipse cx="62" cy="92" rx="20" ry="38" transform="rotate(44 62 92)" />
            <ellipse cx="-50" cy="-92" rx="34" ry="16" transform="rotate(-10 -50 -92)" />
          </g>
          <path d={HERZ} {...KONTUR} />
        </Folge>
      )}
    </g>
  );
}

/** Gesunder Herzmuskel und entzündeter Herzmuskel nebeneinander. */
export default function Herzmuskelentzuendung() {
  return (
    <Zeichnung titel="Zwei Herzen im Schnitt nebeneinander. Links gesund: eine gleichmäßige Muskelwand um die Herzkammer. Rechts bei Herzmuskelentzündung: In der Muskelwand liegen entzündete Stellen. Meist entsteht das nach einem Virusinfekt">
      <defs>
        <clipPath id="herzmuskelentzuendung-herz">
          <path d={HERZ} />
        </clipPath>
      </defs>
      <Etikett x={190} y={86} anker="middle">
        Gesund
      </Etikett>
      <Etikett x={530} y={86} anker="middle" farbe={F.kupferHell}>
        Entzündet
      </Etikett>

      <Herz x={186} y={270} />
      <Herz x={526} y={270} krank />

      <Zeiger von={[110, 500]} nach={[100, 300]} />
      <Etikett x={40} y={534}>
        Herzmuskel
      </Etikett>
      <Unterzeile x={40} y={564}>
        pumpt das Blut
      </Unterzeile>

      <Zeiger von={[620, 500]} nach={[592, 368]} />
      <Etikett x={690} y={534} anker="end" farbe={F.kupferHell}>
        Entzündete Stellen
      </Etikett>
      <Unterzeile x={690} y={564} anker="end">
        im Muskel
      </Unterzeile>

      <Etikett x={360} y={656} anker="middle">
        Meist nach einem Virusinfekt
      </Etikett>
    </Zeichnung>
  );
}
