import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { LEBER, Virus } from './stoffwechsel-blut-teile';

/** Entzündete Stellen in der Leber (Bildkoordinaten). */
const HERDE: [number, number, number][] = [
  [250, 250, 34],
  [440, 226, 28],
  [360, 262, 26],
];

/** Viren, die zur Leber kommen. */
const VIREN: [number, number][] = [
  [130, 120],
  [590, 110],
  [650, 320],
  [150, 420],
];

/** Hepatitis: Viren befallen die Leber, sie entzündet sich; unten A/E und B/C im Vergleich. */
export default function Hepatitis() {
  return (
    <Zeichnung titel="Eine Leber, um die Viren schwirren; an mehreren Stellen ist sie entzündet. Darunter zwei Kästen: Hepatitis A und E heilen meist aus, Hepatitis B und C können bleiben">
      <g transform="translate(360 250)">
        <path d={LEBER} transform="scale(0.88)" fill={F.petrol} stroke={F.linie} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
      {HERDE.map(([x, y, r], i) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <g className="hepatitis-herd-form" style={{ animationDelay: `${1.6 + i * 0.5}s` }}>
            <circle r={r} fill={F.kupfer} fillOpacity="0.75" />
            <circle r={r * 0.5} fill={F.kupferHell} fillOpacity="0.8" />
          </g>
        </g>
      ))}
      {VIREN.map(([x, y], i) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <g className="hepatitis-virus" style={{ animationDelay: `${i * 0.3}s` }}>
            <Virus r={15} />
          </g>
        </g>
      ))}

      <Etikett x={320} y={196} anker="middle">
        Leber
      </Etikett>
      <Zeiger von={[450, 410]} nach={[372, 284]} />
      <Etikett x={470} y={440} anker="middle" farbe={F.kupferHell}>
        Entzündung
      </Etikett>
      <Etikett x={590} y={62} anker="middle">
        Viren
      </Etikett>

      {/* Vergleich unten */}
      <Folge ab={3.2}>
        <rect x="50" y="470" width="290" height="170" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Etikett x={195} y={540} anker="middle">
          A und E
        </Etikett>
        <Unterzeile x={195} y={578} anker="middle">
          heilen meist aus
        </Unterzeile>
      </Folge>
      <Folge ab={4.0}>
        <rect x="380" y="470" width="290" height="170" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={525} y={540} anker="middle" farbe={F.kupferHell}>
          B und C
        </Etikett>
        <Unterzeile x={525} y={578} anker="middle">
          können bleiben
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
