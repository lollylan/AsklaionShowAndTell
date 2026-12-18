import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const KOERNER: [number, number][] = [
  [320, 380], [350, 350], [392, 372], [420, 398], [300, 412], [344, 420], [384, 432], [410, 350],
  [366, 396], [330, 446], [276, 384], [450, 388],
];

/** Hautschnitt: unter der vorgewölbten Haut eine Kapsel voller Hornmasse, oben die Pore. */
export default function Gruetzbeutel() {
  return (
    <Zeichnung titel="Schnitt durch die Haut: Unter der leicht vorgewölbten Haut liegt eine runde Kapsel, gefüllt mit weißlicher Hornmasse und Talg. Oben führt eine kleine Pore zur Hautoberfläche">
      {/* Schichten: Unterhaut, Lederhaut, Oberhaut mit Vorwölbung */}
      <rect x="40" y="250" width="640" height="420" fill={F.petrolDunkel} />
      <path d="M40 250 L220 250 C280 250 290 190 360 190 C430 190 440 250 500 250 L680 250 L680 520 L40 520 Z" fill={F.petrol} />
      <path
        d="M40 230 L220 230 C280 230 290 170 360 170 C430 170 440 230 500 230 L680 230 L680 254 L500 254 C440 254 430 194 360 194 C290 194 280 254 220 254 L40 254 Z"
        fill={F.petrolHell}
      />
      <path d="M40 230 L220 230 C280 230 290 170 360 170 C430 170 440 230 500 230 L680 230" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />

      {/* Pore */}
      <path d="M360 172 L360 290" stroke={F.tief} strokeWidth="8" strokeLinecap="round" />

      <g className="gruetzbeutel-zyste-form">
        <ellipse cx="362" cy="394" rx="124" ry="96" fill={F.creme} stroke={F.linie} strokeWidth="6" />
        {KOERNER.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill={F.leise} />
        ))}
      </g>

      <Etikett x={360} y={110} anker="middle">
        Pore
      </Etikett>
      <Zeiger von={[360, 120]} nach={[360, 172]} />

      <Folge ab={0.8}>
        <Zeiger von={[580, 330]} nach={[478, 370]} />
        <Etikett x={560} y={310}>
          Kapsel
        </Etikett>
        <Zeiger von={[180, 590]} nach={[310, 440]} />
        <Etikett x={60} y={620}>
          Hornmasse und Talg
        </Etikett>
      </Folge>
      <Unterzeile x={60} y={220}>
        Haut
      </Unterzeile>
    </Zeichnung>
  );
}
