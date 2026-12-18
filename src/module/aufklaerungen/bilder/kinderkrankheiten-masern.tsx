import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Spritze } from './kinder-mann-frau-teile';

/** Flecken in Wellen: hinter den Ohren, im Gesicht, am Rumpf, an den Armen (Kopf-Koordinaten bzw. Bild). */
const OHREN: [number, number, number][] = [
  [-60, 22, 6],
  [-54, 38, 5],
  [60, 22, 6],
  [54, 38, 5],
];
const GESICHT: [number, number, number][] = [
  [-36, 22, 5],
  [34, 24, 6],
  [-12, 50, 5],
  [16, 52, 5],
  [-30, -34, 5],
  [32, -32, 5],
];
const RUMPF: [number, number, number][] = [
  [190, 300, 8],
  [236, 292, 7],
  [276, 310, 8],
  [206, 346, 7],
  [254, 352, 9],
  [180, 396, 8],
  [226, 404, 7],
  [272, 392, 8],
  [200, 450, 7],
  [250, 460, 8],
];
const ARME: [number, number, number][] = [
  [126, 330, 6],
  [120, 380, 7],
  [334, 330, 6],
  [340, 382, 7],
];

/** Masern: rote Augen, Ausschlag beginnt hinter den Ohren und breitet sich aus; darunter die zwei Impfungen. */
export default function KinderkrankheitenMasern() {
  return (
    <Zeichnung titel="Masern bei einem Kind: rote Augen, der fleckige Ausschlag beginnt hinter den Ohren und breitet sich über Gesicht und Körper aus. Darunter: Zwei Impfungen schützen, mit elf und mit fünfzehn Monaten">
      {/* Körper */}
      <rect x="104" y="286" width="40" height="150" rx="20" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="316" y="286" width="40" height="150" rx="20" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M150 300 Q150 264 230 264 Q310 264 310 300 L300 500 L160 500 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />

      {/* Kopf */}
      <g transform="translate(230 170) scale(1.3)">
        <ellipse cx="-62" cy="0" rx="10" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="62" cy="0" rx="10" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="0" cy="0" rx="58" ry="66" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path
          d="M-56 -18 Q-54 -70 0 -68 Q54 -70 56 -18 Q40 -44 0 -46 Q-40 -44 -56 -18 Z"
          fill={F.petrolHell}
          stroke={F.linie}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="-20" cy="-6" r="9" fill={F.kupferHell} />
        <circle cx="20" cy="-6" r="9" fill={F.kupferHell} />
        <circle cx="-20" cy="-6" r="4.5" fill={F.tief} />
        <circle cx="20" cy="-6" r="4.5" fill={F.tief} />
        <path d="M-12 36 Q0 30 12 36" {...KONTUR} stroke={F.tief} strokeWidth={3} />
        <Folge ab={0.6}>
          {OHREN.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupfer} />
          ))}
        </Folge>
        <Folge ab={1.4}>
          {GESICHT.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupfer} />
          ))}
        </Folge>
      </g>
      <Folge ab={2.2}>
        {RUMPF.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupfer} />
        ))}
      </Folge>
      <Folge ab={3}>
        {ARME.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupfer} />
        ))}
      </Folge>

      {/* Beschriftung */}
      <Etikett x={400} y={100}>
        rote Augen
      </Etikett>
      <Zeiger von={[396, 108]} nach={[262, 160]} />
      <Etikett x={400} y={226}>
        hinter den Ohren
      </Etikett>
      <Zeiger von={[396, 216]} nach={[312, 200]} />
      <Etikett x={400} y={388}>
        dann überall
      </Etikett>
      <Zeiger von={[396, 380]} nach={[290, 380]} />

      {/* Impfung */}
      <Etikett x={360} y={576} anker="middle" farbe={F.kupferHell}>
        Zwei Impfungen schützen
      </Etikett>
      <g transform="translate(150 636)">
        <Spritze />
      </g>
      <Unterzeile x={244} y={644} farbe={F.linie}>
        11 Monate
      </Unterzeile>
      <g transform="translate(460 636)">
        <Spritze />
      </g>
      <Unterzeile x={554} y={644} farbe={F.linie}>
        15 Monate
      </Unterzeile>
    </Zeichnung>
  );
}
