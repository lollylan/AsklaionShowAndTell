import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Oberkörper von vorn: Der Schmerz sitzt im Oberbauch und zieht wie ein Gürtel nach beiden
// Seiten bis in den Rücken. In Bewegung breitet sich das Band von der Mitte her aus.

const RUMPF =
  'M230 70 C200 80 180 110 180 160 L200 380 C205 460 200 520 190 590 L530 590 C520 520 515 460 520 380 L540 160 C540 110 520 80 490 70 Z';

export default function PankreatitisSchmerz() {
  return (
    <Zeichnung titel="Oberkörper von vorn: Bei der akuten Bauchspeicheldrüsenentzündung sitzt ein heftiger Schmerz im Oberbauch und zieht wie ein Gürtel nach beiden Seiten in den Rücken.">
      <defs>
        <clipPath id="pankreatitis-schmerz-rumpf">
          <path d={RUMPF} />
        </clipPath>
      </defs>
      <path d={RUMPF} fill={F.petrolDunkel} />
      {/* Rippenbogen und Nabel */}
      <path d="M250 300 Q360 200 470 300" {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <path d="M350 470 Q360 482 370 470" {...KONTUR} stroke={F.leise} strokeWidth="3" />

      {/* Gürtel */}
      <g clipPath="url(#pankreatitis-schmerz-rumpf)" opacity="0.9">
        <Wachsen d="M360 350 L170 350" farbe={F.kupfer} breite={64} dauer={1.8} ab={0.6} kappe="butt" />
        <Wachsen d="M360 350 L550 350" farbe={F.kupfer} breite={64} dauer={1.8} ab={0.6} kappe="butt" />
      </g>
      <ellipse cx="360" cy="350" rx="70" ry="38" fill={F.kupferHell} opacity="0.85" />
      <path d="M230 70 C200 80 180 110 180 160 L200 380 C205 460 200 520 190 590 M530 590 C520 520 515 460 520 380 L540 160 C540 110 520 80 490 70" {...KONTUR} />

      <Folge ab={2.4} von={0}>
        <Pfeil d="M190 350 C140 350 116 322 112 280" farbe={F.kupferHell} />
        <Pfeil d="M530 350 C580 350 604 322 608 280" farbe={F.kupferHell} />
      </Folge>

      <Unterzeile x={360} y={130} anker="middle">
        Oberkörper von vorn
      </Unterzeile>
      <Unterzeile x={30} y={250}>
        in den
      </Unterzeile>
      <Unterzeile x={30} y={276}>
        Rücken
      </Unterzeile>

      <Etikett x={360} y={650} anker="middle" farbe={F.kupferHell}>
        Schmerz wie ein Gürtel
      </Etikett>
      <Unterzeile x={360} y={684} anker="middle">
        plötzlich, heftig, mit Übelkeit und Erbrechen
      </Unterzeile>
    </Zeichnung>
  );
}
