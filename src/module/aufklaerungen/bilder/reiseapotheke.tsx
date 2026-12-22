import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Grundausstattung der Reiseapotheke: in der Mitte die Tasche, darum sechs Fächer – Mittel gegen
// Schmerzen und Fieber, Trinklösung und Durchfallmittel, Pflaster und Verband, Thermometer,
// Sonnenschutz, Mückenschutz. In Bewegung erscheinen die Dinge nacheinander.

const LINKS = 130;
const RECHTS = 590;
const REIHEN = [130, 330, 530];

function Tabletten({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 56} y={y - 36} width="112" height="72" rx="10" {...KONTUR} fill={F.petrol} />
      {[-32, 0, 32].map((dx) =>
        [-16, 16].map((dy) => <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r="10" fill={F.creme} stroke={F.linie} strokeWidth="2" />),
      )}
    </g>
  );
}

function Beutel({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 40} y={y - 46} width="80" height="92" rx="8" {...KONTUR} fill={F.petrolHell} />
      <path d={`M${x - 40} ${y - 30} L${x + 40} ${y - 30}`} stroke={F.linie} strokeWidth="3" strokeDasharray="5 5" />
      <path d={`M${x} ${y - 14} C${x - 22} ${y + 10} ${x - 14} ${y + 28} ${x} ${y + 28} C${x + 14} ${y + 28} ${x + 22} ${y + 10} ${x} ${y - 14} Z`} fill={F.creme} />
    </g>
  );
}

function Pflaster({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`rotate(-20 ${x} ${y})`}>
      <rect x={x - 62} y={y - 22} width="124" height="44" rx="22" {...KONTUR} fill={F.kupferHell} />
      <rect x={x - 22} y={y - 22} width="44" height="44" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      {[-44, -34, 34, 44].map((dx) => (
        <circle key={dx} cx={x + dx} cy={y + (dx % 20 === 0 ? 8 : -8)} r="3" fill={F.kupfer} />
      ))}
    </g>
  );
}

function Thermometer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`rotate(-30 ${x} ${y})`}>
      <rect x={x - 66} y={y - 15} width="116" height="30" rx="15" {...KONTUR} fill={F.creme} />
      <rect x={x - 40} y={y - 8} width="50" height="16" rx="4" fill={F.petrolDunkel} />
      <path d={`M${x + 50} ${y - 6} L${x + 76} ${y - 3} L${x + 76} ${y + 3} L${x + 50} ${y + 6} Z`} {...KONTUR} fill={F.leise} />
    </g>
  );
}

function Tube({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 30} ${y - 40} L${x + 30} ${y - 40} L${x + 22} ${y + 28} L${x - 22} ${y + 28} Z`} {...KONTUR} fill={F.kupferHell} />
      <rect x={x - 16} y={y + 28} width="32" height="18" rx="4" {...KONTUR} fill={F.petrolHell} />
      <circle cx={x} cy={y - 8} r="10" fill={F.creme} />
      {[0, 60, 120, 180, 240, 300].map((w) => (
        <line key={w} x1={x} y1={y - 8 - 14} x2={x} y2={y - 8 - 20} stroke={F.creme} strokeWidth="3" strokeLinecap="round" transform={`rotate(${w} ${x} ${y - 8})`} />
      ))}
    </g>
  );
}

function Spray({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y - 20} width="48" height="68" rx="10" {...KONTUR} fill={F.petrol} />
      <rect x={x - 12} y={y - 42} width="24" height="22" rx="4" {...KONTUR} fill={F.petrolHell} />
      <path d={`M${x + 14} ${y - 36} l22 -9 M${x + 14} ${y - 30} l24 0 M${x + 14} ${y - 24} l22 9`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {/* Mücke, durchgestrichen */}
      <ellipse cx={x} cy={y + 16} rx="9" ry="5" fill={F.creme} />
      <path d={`M${x - 6} ${y + 12} l-6 -8 M${x + 6} ${y + 12} l6 -8`} stroke={F.creme} strokeWidth="2" strokeLinecap="round" />
      <path d={`M${x - 14} ${y + 28} L${x + 14} ${y + 2}`} stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export default function Reiseapotheke() {
  const [a, b, c] = REIHEN;
  return (
    <Zeichnung titel="Die Reiseapotheke als Tasche in der Mitte, darum die Grundausstattung: Mittel gegen Schmerzen und Fieber, Trinklösung und Mittel gegen Durchfall, Pflaster und Verband, Fieberthermometer, Sonnenschutz und Mückenschutz.">
      {/* Tasche */}
      <g transform="translate(72 32) scale(0.8)">
        <path d="M318 262 Q318 226 360 226 Q402 226 402 262" {...KONTUR} strokeWidth="8" />
        <rect x="262" y="260" width="196" height="150" rx="20" {...KONTUR} fill={F.kupfer} />
        <path d="M262 300 L458 300" stroke={F.linie} strokeWidth="3" />
        <circle cx="360" cy="350" r="38" fill={F.creme} />
        <path d="M360 326 L360 374 M336 350 L384 350" stroke={F.kupfer} strokeWidth="12" strokeLinecap="butt" />
      </g>
      <Unterzeile x={360} y={404} anker="middle">
        angepasst an
      </Unterzeile>
      <Unterzeile x={360} y={432} anker="middle">
        Ziel und Dauer
      </Unterzeile>

      <Folge ab={0.4}>
        <Tabletten x={LINKS} y={a} />
        <Etikett x={LINKS} y={a + 84} anker="middle">
          Schmerz, Fieber
        </Etikett>
      </Folge>
      <Folge ab={1.1}>
        <Beutel x={RECHTS} y={a} />
        <Etikett x={RECHTS} y={a + 84} anker="middle">
          Durchfall
        </Etikett>
      </Folge>
      <Folge ab={1.8}>
        <Pflaster x={LINKS} y={b} />
        <Etikett x={LINKS} y={b + 84} anker="middle">
          Pflaster, Verband
        </Etikett>
      </Folge>
      <Folge ab={2.5}>
        <Thermometer x={RECHTS} y={b} />
        <Etikett x={RECHTS} y={b + 84} anker="middle">
          Thermometer
        </Etikett>
      </Folge>
      <Folge ab={3.2}>
        <Tube x={LINKS} y={c} />
        <Etikett x={LINKS} y={c + 84} anker="middle">
          Sonnenschutz
        </Etikett>
      </Folge>
      <Folge ab={3.9}>
        <Spray x={RECHTS} y={c} />
        <Etikett x={RECHTS} y={c + 84} anker="middle">
          Mückenspray
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
