import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Selbstkontrolle von Kopf bis Fuß: ein Körper mit den Stellen, die gern vergessen werden.
// In Bewegung erscheinen die Punkte nacheinander von oben nach unten.

const S = 0.7;
const X0 = 185;
const Y0 = 60;
/** Punkt des Körpers (Koordinaten der Figur) auf der Zeichenfläche. */
const p = (x: number, y: number): [number, number] => [X0 + x * S, Y0 + y * S];

const STELLEN: { punkt: [number, number]; text: string; x: number; y: number; rechts?: boolean; von: [number, number] }[] = [
  { punkt: p(250, 74), text: 'Kopfhaut', x: 40, y: 96, von: [176, 88] },
  { punkt: p(294, 128), text: 'hinter den Ohren', x: 690, y: 130, rechts: true, von: [448, 124] },
  { punkt: p(250, 330), text: 'Rücken und Po', x: 690, y: 300, rechts: true, von: [480, 292] },
  { punkt: p(128, 462), text: 'Nägel', x: 40, y: 396, von: [124, 388] },
  { punkt: p(300, 668), text: 'Fußsohlen', x: 690, y: 520, rechts: true, von: [536, 514] },
  { punkt: p(200, 668), text: 'zwischen den Zehen', x: 24, y: 574, von: [210, 550] },
];

export default function MuttermaleSelbstkontrolle() {
  return (
    <Zeichnung titel="Ein Körper mit markierten Stellen, die bei der Selbstkontrolle der Haut gern vergessen werden: Kopfhaut, hinter den Ohren, Rücken und Po, Nägel, Fußsohlen und die Haut zwischen den Zehen. Dazu der Hinweis: gutes Licht, großer Spiegel und Handspiegel, Fotos mit Lineal.">
      <g transform={`translate(${X0} ${Y0}) scale(${S})`}>
        <Koerper praefix="muttermale-selbstkontrolle" />
      </g>

      {STELLEN.map(({ punkt, text, x, y, rechts, von }, i) => (
        <Folge key={text} ab={0.5 + i * 0.6} von={0.15}>
          <Zeiger von={von} nach={punkt} />
          <circle cx={punkt[0]} cy={punkt[1]} r="11" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
          <Etikett x={x} y={y} anker={rechts ? 'end' : 'start'}>
            {text}
          </Etikett>
        </Folge>
      ))}

      <Etikett x={360} y={628} anker="middle" farbe={F.kupferHell}>
        Von Kopf bis Fuß, alle paar Monate
      </Etikett>
      <Unterzeile x={360} y={660} anker="middle">
        gutes Licht, großer Spiegel und Handspiegel
      </Unterzeile>
      <Unterzeile x={360} y={688} anker="middle">
        Fotos mit Lineal zeigen Veränderungen
      </Unterzeile>
    </Zeichnung>
  );
}
