import type { CSSProperties } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

/** Insulinbildende Zellen in der vergrößerten Inselzelle. */
const ZELLEN: [number, number][] = [
  [505, 165],
  [560, 145],
  [600, 200],
  [545, 215],
  [490, 235],
  [580, 260],
];

/** Abwehrzellen: Lage und Richtung, aus der sie herankommen. */
const ABWEHR: [number, number, number, number][] = [
  [450, 150, -50, -30],
  [630, 150, 50, -30],
  [530, 290, 0, 50],
];

/** Zucker im Blut: die ersten liegen schon da, weitere kommen dazu. */
const ZUCKER: [number, number][] = [
  [110, 468],
  [180, 500],
  [250, 466],
  [320, 498],
  [400, 470],
  [470, 502],
  [540, 468],
  [610, 498],
  [145, 504],
  [290, 470],
  [440, 504],
  [580, 470],
];

function Zucker({ x, y }: { x: number; y: number }) {
  return (
    <polygon
      points="13,0 6.5,11.3 -6.5,11.3 -13,0 -6.5,-11.3 6.5,-11.3"
      transform={`translate(${x} ${y})`}
      fill={F.kupfer}
    />
  );
}

/** Abwehrzelle: kleine Kugel mit kurzen Fortsätzen. */
function Abwehrzelle() {
  return (
    <g>
      {[0, 60, 120, 180, 240, 300].map((w) => (
        <line key={w} x1="0" y1="-18" x2="0" y2="-28" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" transform={`rotate(${w})`} />
      ))}
      <circle r="18" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

/** Diabetes Typ 1: Die Abwehr zerstört die Insulinzellen, ohne Insulin bleibt die Zelle zu. */
export default function DiabetesTyp1() {
  return (
    <Zeichnung titel="Oben die Bauchspeicheldrüse mit einer vergrößerten Inselzelle: Abwehrzellen greifen an, die insulinbildenden Zellen gehen zugrunde. Unten das Blut voller Zucker über einer Körperzelle, die ohne Insulin verschlossen bleibt">
      {/* Bauchspeicheldrüse */}
      <path
        d="M70 190 C60 140 110 120 150 140 C200 160 260 130 320 128 C360 126 385 140 380 160 C375 180 340 182 300 186 C250 192 210 210 180 232 C140 262 80 240 70 190 Z"
        fill={F.petrol}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="262" cy="166" r="13" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      {/* Lupenlinien zur Vergrößerung */}
      <path d="M272 156 L424 116 M272 177 L424 270" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
      <Etikett x={220} y={290} anker="middle">
        Bauchspeicheldrüse
      </Etikett>

      {/* Vergrößerte Inselzelle */}
      <circle cx="540" cy="200" r="125" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      {ZELLEN.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          {/* zerstörte Zelle: Endzustand */}
          <circle cx={x} cy={y} r="22" fill="none" stroke={F.leise} strokeWidth="3" strokeDasharray="5 6" />
          {/* gesunde Zelle, vergeht in Bewegung */}
          <circle
            className="diabetes-typ-1-zelle"
            style={{ animationDelay: `${1.8 + i * 0.4}s` }}
            cx={x}
            cy={y}
            r="22"
            fill={F.petrolHell}
            stroke={F.linie}
            strokeWidth="3"
            opacity="0"
          />
        </g>
      ))}
      {ABWEHR.map(([x, y, dx, dy]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <g className="diabetes-typ-1-abwehr" style={{ '--d-x': `${dx}px`, '--d-y': `${dy}px` } as CSSProperties}>
            <Abwehrzelle />
          </g>
        </g>
      ))}
      <Etikett x={540} y={52} anker="middle" farbe={F.kupferHell}>
        Abwehr greift an
      </Etikett>
      <Unterzeile x={540} y={360} anker="middle">
        Insulinzellen gehen zugrunde
      </Unterzeile>

      {/* Unten: kein Insulin, der Zucker staut sich im Blut */}
      <Etikett x={360} y={420} anker="middle" farbe={F.kupferHell}>
        Kein Insulin
      </Etikett>
      <rect x="60" y="442" width="600" height="86" fill={F.petrolHell} fillOpacity="0.25" />
      <path d="M60 442 L660 442 M60 528 L340 528 M380 528 L660 528" {...KONTUR} />
      {ZUCKER.map(([x, y], i) =>
        i < 8 ? (
          <Zucker key={`${x}-${y}`} x={x} y={y} />
        ) : (
          <Folge key={`${x}-${y}`} ab={4.4 + (i - 8) * 0.4} von={0} dauer={0.6}>
            <Zucker x={x} y={y} />
          </Folge>
        ),
      )}
      <Unterzeile x={360} y={566} anker="middle">
        Zucker staut sich im Blut
      </Unterzeile>

      {/* Körperzelle, Tür bleibt zu */}
      <path
        d="M380 596 L450 596 Q490 596 490 630 L490 664 Q490 698 450 698 L270 698 Q230 698 230 664 L230 630 Q230 596 270 596 L340 596"
        {...KONTUR}
        fill={F.petrol}
      />
      <path d="M340 584 L340 608 M380 584 L380 608" {...KONTUR} strokeWidth="6" />
      <path d="M340 596 L380 596" {...KONTUR} stroke={F.kupfer} strokeWidth="8" />
      <Unterzeile x={360} y={660} anker="middle" farbe={F.linie}>
        Körperzelle
      </Unterzeile>
    </Zeichnung>
  );
}
