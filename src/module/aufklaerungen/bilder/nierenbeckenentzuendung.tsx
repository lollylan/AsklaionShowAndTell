import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Links eine aufgeschnittene Niere: Im Nierenbecken, wo sich der Urin sammelt, sitzt die
// Entzündung. Rechts der Rücken mit der Stelle, an der es wehtut. In Bewegung erscheinen
// erst die Bakterien, dann die Schmerzstelle.

const NIERE =
  'M250 110 C150 100 90 190 95 300 C100 410 160 500 250 490 C310 484 330 430 300 380 C285 355 285 245 300 220 C330 170 310 116 250 110 Z';
const BECKEN =
  'M206 300 C210 262 262 240 306 236 C298 262 298 300 310 330 C330 372 344 420 348 480 L326 480 C322 430 312 392 296 362 C262 352 212 336 206 300 Z';
const KELCHE = 'M236 282 L176 220 M214 300 L138 300 M236 320 L176 384';
const HARNLEITER = 'M337 478 C342 540 350 600 352 690';
const STAEBCHEN: [number, number, number][] = [
  [240, 286, 30],
  [262, 316, -40],
  [286, 276, 70],
  [296, 336, 10],
  [322, 400, 70],
  [336, 450, 80],
  [344, 540, 85],
  [349, 620, 88],
];

export default function Nierenbeckenentzuendung() {
  return (
    <Zeichnung titel="Links eine aufgeschnittene Niere: Bakterien sind über den Harnleiter aufgestiegen, das Nierenbecken ist entzündet. Rechts der Rücken: Der Schmerz sitzt seitlich in der Flanke, meist auf einer Seite.">
      {/* Harnleiter */}
      <path d={HARNLEITER} {...KONTUR} strokeWidth="24" strokeLinecap="butt" />
      <path d={HARNLEITER} {...KONTUR} stroke={F.kupfer} strokeWidth="16" strokeLinecap="butt" />

      {/* Niere im Schnitt */}
      <path d={NIERE} {...KONTUR} fill={F.petrol} />
      <path d={KELCHE} {...KONTUR} stroke={F.linie} strokeWidth="30" />
      <path d={KELCHE} {...KONTUR} stroke={F.kupfer} strokeWidth="22" />
      <path d={BECKEN} fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M236 282 L214 262 M214 300 L196 300 M236 320 L214 340" {...KONTUR} stroke={F.kupfer} strokeWidth="22" />
      <path d="M336 466 L338 500" {...KONTUR} stroke={F.kupfer} strokeWidth="16" strokeLinecap="butt" />

      <Folge ab={0.8} von={0} dauer={1.2}>
        <g stroke={F.creme} strokeWidth="6" strokeLinecap="round">
          {STAEBCHEN.map(([x, y, w]) => (
            <line key={`${x}-${y}`} x1={-6} y1={0} x2={6} y2={0} transform={`translate(${x} ${y}) rotate(${w})`} />
          ))}
        </g>
      </Folge>

      {/* Rücken */}
      <path d="M500 330 C490 400 500 500 490 570 L670 570 C660 500 670 400 660 330 Z" fill={F.petrolDunkel} />
      <path d="M500 330 C490 400 500 500 490 570 M670 570 C660 500 670 400 660 330" {...KONTUR} />
      <path d="M580 340 L580 560" stroke={F.leise} strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round" />
      <ellipse cx="546" cy="450" rx="16" ry="26" fill={F.petrol} stroke={F.leise} strokeWidth="2" />
      <Folge ab={2.2} von={0}>
        <ellipse cx="614" cy="450" rx="16" ry="26" fill={F.kupfer} />
        <circle cx="614" cy="450" r="44" fill="none" stroke={F.kupferHell} strokeWidth="5" />
      </Folge>

      <Unterzeile x={120} y={90}>
        Niere im Schnitt
      </Unterzeile>

      <Etikett x={350} y={190} farbe={F.kupferHell}>
        Nierenbecken
      </Etikett>
      <Unterzeile x={350} y={220}>
        entzündet
      </Unterzeile>
      <Zeiger von={[344, 198]} nach={[282, 262]} />

      <Unterzeile x={250} y={610} anker="end">
        Harnleiter
      </Unterzeile>
      <Zeiger von={[256, 604]} nach={[336, 590]} />

      <Unterzeile x={580} y={310} anker="middle">
        Rücken
      </Unterzeile>
      <Etikett x={580} y={616} anker="middle" farbe={F.kupferHell}>
        Flankenschmerz
      </Etikett>
      <Unterzeile x={580} y={648} anker="middle">
        Fieber, Schüttelfrost
      </Unterzeile>
    </Zeichnung>
  );
}
