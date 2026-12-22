import { Etikett, F, Fluss, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Nach der Operation: offene Wunde täglich ausduschen, nicht mit der Klinge rasieren, Haarentfernung
// mit dem Laser kann Rückfälle seltener machen. In Bewegung läuft das Wasser aus der Brause.

const SPALTEN = [130, 360, 590];
const MITTE = 250;

function Brause({ x }: { x: number }) {
  const strahlen = [-36, -12, 12, 36];
  return (
    <g>
      <path d={`M${x + 60} ${MITTE - 110} L${x + 60} ${MITTE - 80} C${x + 60} ${MITTE - 60} ${x + 30} ${MITTE - 66} ${x + 10} ${MITTE - 56}`} {...KONTUR} strokeWidth="8" />
      <path d={`M${x - 56} ${MITTE - 36} C${x - 50} ${MITTE - 70} ${x + 50} ${MITTE - 70} ${x + 56} ${MITTE - 36} Z`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {strahlen.map((dx) => (
        <g key={dx}>
          <path d={`M${x + dx} ${MITTE - 22} L${x + dx * 1.3} ${MITTE + 76}`} stroke={F.leise} strokeWidth="4" strokeLinecap="round" strokeDasharray="10 12" />
          <Fluss d={`M${x + dx} ${MITTE - 22} L${x + dx * 1.3} ${MITTE + 76}`} farbe={F.linie} breite={6} dauer={1} />
        </g>
      ))}
    </g>
  );
}

function Rasierer({ x }: { x: number }) {
  return (
    <g>
      <g transform={`rotate(28 ${x} ${MITTE})`}>
        <rect x={x - 12} y={MITTE - 20} width="24" height="110" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x={x - 54} y={MITTE - 62} width="108" height="44" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d={`M${x - 42} ${MITTE - 46} L${x + 42} ${MITTE - 46} M${x - 42} ${MITTE - 34} L${x + 42} ${MITTE - 34}`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx={x} cy={MITTE} r="96" fill="none" stroke={F.kupfer} strokeWidth="7" />
      <path d={`M${x - 68} ${MITTE - 68} L${x + 68} ${MITTE + 68}`} stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

function Laser({ x }: { x: number }) {
  return (
    <g>
      <g transform={`rotate(-30 ${x} ${MITTE})`}>
        <rect x={x - 26} y={MITTE - 96} width="52" height="120" rx="14" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <rect x={x - 16} y={MITTE + 24} width="32" height="20" rx="4" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d={`M${x} ${MITTE + 48} L${x} ${MITTE + 92}`} stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" strokeDasharray="4 10" />
      </g>
      <path d={`M${x - 80} ${MITTE + 96} L${x + 80} ${MITTE + 96}`} {...KONTUR} />
      {[-10, 20, 50].map((dx) => (
        <path key={dx} d={`M${x + dx} ${MITTE + 96} l6 -20`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
  );
}

export default function SteissbeinfistelNachsorge() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Nach der Operation: eine offene Wunde täglich mit klarem Wasser ausduschen, die Gesäßfalte nicht mit der Klinge rasieren, weil das Rückfälle fördert. Eine Haarentfernung mit dem Laser kann Rückfälle seltener machen. Wenn es wieder nässt, bitte melden.">
      <Brause x={a} />
      <Rasierer x={b} />
      <Laser x={c} />

      <Etikett x={a} y={410} anker="middle">
        Ausduschen
      </Etikett>
      <Unterzeile x={a} y={440} anker="middle">
        täglich, mit
      </Unterzeile>
      <Unterzeile x={a} y={466} anker="middle">
        klarem Wasser
      </Unterzeile>

      <Etikett x={b} y={410} anker="middle" farbe={F.kupferHell}>
        Nicht rasieren
      </Etikett>
      <Unterzeile x={b} y={440} anker="middle">
        die Klinge fördert
      </Unterzeile>
      <Unterzeile x={b} y={466} anker="middle">
        Rückfälle
      </Unterzeile>

      <Etikett x={c} y={410} anker="middle">
        Laser
      </Etikett>
      <Unterzeile x={c} y={440} anker="middle">
        Haare entfernen kann
      </Unterzeile>
      <Unterzeile x={c} y={466} anker="middle">
        Rückfälle senken
      </Unterzeile>

      <path d="M50 540 L670 540" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Etikett x={360} y={604} anker="middle" farbe={F.kupferHell}>
        Nässt es wieder? Bitte melden
      </Etikett>
      <Unterzeile x={360} y={638} anker="middle">
        eine Fistel kann auch nach Jahren wiederkommen
      </Unterzeile>
    </Zeichnung>
  );
}
