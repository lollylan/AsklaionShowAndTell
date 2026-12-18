import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const BASIS_Y = 480;
const GRUND_Y = 560;
/** Mahlzeiten: Mitte der Spitze. */
const MAHLZEITEN = [170, 340, 510];

/** Teller von oben mit Besteck. */
function Teller({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 240)`}>
      <ellipse rx="44" ry="26" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <ellipse rx="26" ry="14" fill="none" stroke={F.petrol} strokeWidth="3" />
      <path d="M-60 -18 L-60 20 M60 -18 L60 20" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Spitze des Mahlzeiteninsulins über der Basis. */
function Spitze({ x }: { x: number }) {
  return (
    <path
      d={`M${x - 75} ${BASIS_Y} C${x - 45} ${BASIS_Y} ${x - 25} 330 ${x} 330 C${x + 25} 330 ${x + 45} ${BASIS_Y} ${x + 75} ${BASIS_Y} Z`}
      fill={F.kupfer}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Basis-Bolus: gleichmäßiges Basisinsulin, dazu eine Spitze zu jeder Mahlzeit. */
export default function DiabetesTyp1Insulin() {
  return (
    <Zeichnung titel="Insulin über einen Tag: unten ein gleichmäßiges Band Basisinsulin für Tag und Nacht, darüber zu Frühstück, Mittag- und Abendessen je eine Spitze schnelles Mahlzeiteninsulin">
      <Etikett x={360} y={88} anker="middle" farbe={F.kupferHell}>
        Mahlzeiteninsulin
      </Etikett>
      <Unterzeile x={360} y={122} anker="middle">
        schnell, zu jedem Essen
      </Unterzeile>

      {/* Sonne links, Mond rechts: der Tag läuft von links nach rechts */}
      <g transform="translate(80 400)">
        <circle r="20" fill={F.kupferHell} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((w) => (
          <line key={w} x1="0" y1="-28" x2="0" y2="-38" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" transform={`rotate(${w})`} />
        ))}
      </g>
      <path d="M648 380 A26 26 0 1 0 662 424 A20 20 0 1 1 648 380 Z" fill={F.leise} />

      {/* Basisband */}
      <Folge ab={0.4}>
        <rect x="60" y={BASIS_Y} width="610" height={GRUND_Y - BASIS_Y} fill={F.petrolHell} />
      </Folge>
      <Wachsen d={`M60 ${BASIS_Y} L670 ${BASIS_Y}`} ab={0.4} dauer={1.6} breite={4} />
      <path d={`M60 ${GRUND_Y} L670 ${GRUND_Y}`} {...KONTUR} />

      {MAHLZEITEN.map((x, i) => (
        <Folge key={x} ab={2.2 + i * 1.1}>
          <Teller x={x} />
          <Pfeil d={`M${x} 276 L${x} 312`} farbe={F.leise} breite={4} />
          <g className="diabetes-typ-1-insulin-spitze" style={{ animationDelay: `${2.4 + i * 1.1}s` }}>
            <Spitze x={x} />
          </g>
        </Folge>
      ))}

      <Etikett x={60} y={620}>
        Basisinsulin
      </Etikett>
      <Unterzeile x={60} y={654}>
        Grundbedarf, Tag und Nacht
      </Unterzeile>
    </Zeichnung>
  );
}
