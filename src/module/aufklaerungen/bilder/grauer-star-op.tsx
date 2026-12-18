import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung } from './bausteine';

// Vorderer Teil des Auges im Schnitt, in drei Schritten untereinander: Schnitt am Rand der
// Hornhaut, die trübe Linse wird zerkleinert und abgesaugt, die Kunstlinse entfaltet sich in der
// leeren Linsenkapsel. Jede Reihe hat ihre Mitte bei x = 190.

const REIHEN = [130, 360, 590];
const X = 190;

/** Hornhaut, Regenbogenhaut und Linsenkapsel um (0, 0). */
function Vorderauge({ children }: { children?: React.ReactNode }) {
  return (
    <g>
      <path d="M-40 -78 C-110 -60 -110 60 -40 78" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <path d="M-34 -76 L-34 -28 M-34 28 L-34 76" stroke={F.petrolHell} strokeWidth="9" strokeLinecap="round" />
      {/* Linsenkapsel */}
      <ellipse cx="10" cy="0" rx="34" ry="62" fill="none" stroke={F.leise} strokeWidth="3" strokeDasharray="7 6" />
      {children}
    </g>
  );
}

/** Ablauf der Operation am grauen Star in drei Schritten. */
export default function GrauerStarOp() {
  return (
    <Zeichnung titel="Die Operation in drei Schritten untereinander: ein kleiner Schnitt am Rand der Hornhaut; die trübe Linse wird mit einer dünnen Sonde zerkleinert und abgesaugt; eine klare Kunstlinse wird in die leere Linsenhülle gesetzt und bleibt dort">
      {/* 1: Schnitt */}
      <Folge ab={0.4}>
        <g transform={`translate(${X} ${REIHEN[0]})`}>
          <Vorderauge>
            <ellipse cx="10" cy="0" rx="30" ry="58" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
            <path d="M-78 -46 L-60 -36" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
          </Vorderauge>
        </g>
        <Etikett x={360} y={REIHEN[0] - 6}>
          1  Kleiner Schnitt
        </Etikett>
        <Unterzeile x={360} y={REIHEN[0] + 26}>
          Auge örtlich betäubt
        </Unterzeile>
      </Folge>

      {/* 2: zerkleinern und absaugen */}
      <Folge ab={2.0}>
        <g transform={`translate(${X} ${REIHEN[1]})`}>
          <Vorderauge>
            <g fill={F.kupferHell} stroke={F.linie} strokeWidth="2.5">
              <circle cx="4" cy="-26" r="12" />
              <circle cx="20" cy="2" r="14" />
              <circle cx="0" cy="24" r="11" />
            </g>
            <path d="M-150 -86 L-6 -6" stroke={F.linie} strokeWidth="9" strokeLinecap="round" />
            <path d="M-150 -86 L-6 -6" stroke={F.petrolDunkel} strokeWidth="3" strokeLinecap="round" />
            <Fluss d="M-6 -6 L-150 -86" farbe={F.kupferHell} breite={6} dauer={1} ab={2.4} />
          </Vorderauge>
        </g>
        <Etikett x={360} y={REIHEN[1] - 6}>
          2  Linse absaugen
        </Etikett>
        <Unterzeile x={360} y={REIHEN[1] + 26}>
          mit einer dünnen Sonde
        </Unterzeile>
      </Folge>

      {/* 3: Kunstlinse */}
      <Folge ab={3.6}>
        <g transform={`translate(${X} ${REIHEN[2]})`}>
          <Vorderauge>
            <path d="M12 -40 C40 -44 44 -50 34 -56" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
            <path d="M8 40 C-20 44 -24 50 -14 56" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="10" cy="0" rx="18" ry="44" fill={F.creme} opacity="0.9" stroke={F.linie} strokeWidth="3" />
          </Vorderauge>
        </g>
        <Etikett x={360} y={REIHEN[2] - 6}>
          3  Kunstlinse
        </Etikett>
        <Unterzeile x={360} y={REIHEN[2] + 26}>
          bleibt ein Leben lang
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
