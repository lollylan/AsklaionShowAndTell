import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Fuß von oben in einem zu engen, spitzen Schuh (gestrichelt): Der Schuh drückt die Zehen zusammen.
// Markiert sind die typischen Stellen für Hühneraugen. In Bewegung erscheinen sie nacheinander.

const ZEHEN: { x: number; y: number; rx: number; ry: number; dreh: number }[] = [
  { x: 298, y: 196, rx: 34, ry: 50, dreh: 8 }, // Großzeh
  { x: 356, y: 176, rx: 24, ry: 46, dreh: 2 },
  { x: 402, y: 192, rx: 22, ry: 42, dreh: -6 },
  { x: 442, y: 218, rx: 20, ry: 38, dreh: -14 },
  { x: 474, y: 254, rx: 18, ry: 32, dreh: -22 },
];
const FUSS =
  'M262 250 C256 300 276 380 290 450 C300 510 296 560 330 590 C366 618 420 606 440 566 C462 520 470 440 486 380 C498 334 500 300 492 270 C440 220 320 216 262 250 Z';
const SCHUH =
  'M236 300 C226 200 300 96 372 84 C440 96 516 200 520 310 C522 420 492 520 470 580 C450 640 320 650 296 590 C270 520 244 400 236 300 Z';

export default function HuehneraugeUrsachen() {
  return (
    <Zeichnung titel="Ein Fuß von oben in einem zu engen, spitzen Schuh. Der Schuh drückt die Zehen zusammen. Markiert sind die typischen Stellen für Hühneraugen: oben auf den Zehengelenken, am kleinen Zeh außen und zwischen den Zehen.">
      <g transform="translate(-50 0)">
      {/* Schuh */}
      <path d={SCHUH} fill={F.petrolDunkel} stroke={F.leise} strokeWidth="4" strokeDasharray="12 10" strokeLinejoin="round" />

      {/* Fuß */}
      <path d={FUSS} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {ZEHEN.map(({ x, y, rx, ry, dreh }) => (
        <ellipse key={x} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${dreh} ${x} ${y})`} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      ))}

      {/* Druck von den Seiten */}
      <Pfeil d="M196 200 L250 214" farbe={F.leise} breite={5} />
      <Pfeil d="M560 230 L508 246" farbe={F.leise} breite={5} />
      <circle cx="356" cy="180" r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <circle cx="488" cy="258" r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <circle cx="424" cy="232" r="11" fill={F.creme} stroke={F.kupfer} strokeWidth="5" />
      </g>

      {/* typische Stellen */}
      <Folge ab={0.6} von={0.15}>
        <Zeiger von={[150, 110]} nach={[296, 176]} />
        <Etikett x={30} y={100}>
          auf den Zehen
        </Etikett>
      </Folge>
      <Folge ab={1.4} von={0.15}>
        <Zeiger von={[560, 336]} nach={[448, 266]} />
        <Etikett x={700} y={360} anker="end">
          am kleinen Zeh
        </Etikett>
      </Folge>
      <Folge ab={2.2} von={0.15}>
        <Zeiger von={[590, 150]} nach={[384, 226]} />
        <Etikett x={700} y={120} anker="end">
          zwischen
        </Etikett>
        <Etikett x={700} y={150} anker="end">
          den Zehen
        </Etikett>
      </Folge>

      <Unterzeile x={24} y={540}>
        zu enger,
      </Unterzeile>
      <Unterzeile x={24} y={568}>
        spitzer Schuh
      </Unterzeile>
      <Zeiger von={[150, 520]} nach={[208, 470]} />

      <Etikett x={360} y={690} anker="middle" farbe={F.kupferHell}>
        Druck und Reibung, immer an derselben Stelle
      </Etikett>
    </Zeichnung>
  );
}
