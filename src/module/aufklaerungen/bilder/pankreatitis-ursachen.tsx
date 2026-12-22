import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Häufigste Ursache: Ein Gallenstein klemmt an der gemeinsamen Mündung von Gallengang und
// Bauchspeicheldrüsengang. In Bewegung staut sich der Saft zurück in die Drüse. Unten die
// zweithäufigste Ursache, der Alkohol.

const DARM = 'M110 130 L110 490';
const DRUESE =
  'M215 360 C260 330 330 350 380 356 C470 350 560 330 640 330 C680 332 680 380 650 392 C560 420 460 440 380 452 C330 480 250 480 220 450 C200 430 200 380 215 360 Z';
const GALLENGANG = 'M360 110 C360 220 320 320 250 410';
const BLASENGANG = 'M362 190 C380 186 396 190 410 196';
const DRUESENGANG = 'M640 362 C540 380 420 404 330 412 C300 414 270 412 250 410';
const MUENDUNG = 'M250 410 L138 420';
const RUECKSTAU = 'M250 410 C270 412 300 414 330 412 C420 404 540 380 640 362';
const HERDE: [number, number, number][] = [
  [300, 440, 10],
  [360, 380, 9],
  [450, 410, 10],
  [540, 366, 9],
  [600, 384, 8],
];

function Rohr({ d, innen }: { d: string; innen: string }) {
  return (
    <g>
      <path d={d} {...KONTUR} strokeWidth="16" />
      <path d={d} {...KONTUR} stroke={innen} strokeWidth="8" />
    </g>
  );
}

export default function PankreatitisUrsachen() {
  return (
    <Zeichnung titel="Ursachen der Bauchspeicheldrüsenentzündung: Am häufigsten klemmt ein Gallenstein an der gemeinsamen Mündung von Gallengang und Bauchspeicheldrüsengang in den Darm, der Verdauungssaft staut sich zurück. Zweithäufigste Ursache ist Alkohol.">
      {/* Zwölffingerdarm */}
      <path d={DARM} {...KONTUR} strokeWidth="68" />
      <path d={DARM} {...KONTUR} stroke={F.petrol} strokeWidth="60" />

      {/* Gallenblase mit Steinen */}
      <path d="M404 196 C430 150 520 116 560 152 C590 190 520 240 462 238 C430 236 410 222 404 196 Z" {...KONTUR} fill={F.petrolHell} />
      <g fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2">
        <circle cx="500" cy="182" r="13" />
        <circle cx="530" cy="166" r="9" />
        <circle cx="470" cy="208" r="10" />
      </g>

      {/* Drüse */}
      <path d={DRUESE} {...KONTUR} fill={F.petrolHell} />
      <Folge ab={2.6} von={0} dauer={1.4}>
        <g fill={F.kupfer}>
          {HERDE.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      </Folge>

      <Rohr d={BLASENGANG} innen={F.creme} />
      <Rohr d={GALLENGANG} innen={F.creme} />
      <Rohr d={DRUESENGANG} innen={F.petrolDunkel} />
      <Rohr d={MUENDUNG} innen={F.petrolDunkel} />
      <Fluss d={RUECKSTAU} farbe={F.kupferHell} breite={7} dauer={2.2} ab={1.2} />

      {/* eingeklemmter Stein */}
      <circle cx="196" cy="415" r="15" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />

      <Unterzeile x={490} y={104} anker="middle">
        Gallenblase
      </Unterzeile>
      <Unterzeile x={296} y={236} anker="end">
        Gallengang
      </Unterzeile>
      <Zeiger von={[302, 230]} nach={[346, 240]} />
      <Unterzeile x={110} y={76} anker="middle">
        Darm
      </Unterzeile>
      <Unterzeile x={560} y={470} anker="middle">
        Bauchspeicheldrüse
      </Unterzeile>

      <Etikett x={200} y={540} farbe={F.kupferHell}>
        Stein klemmt
      </Etikett>
      <Unterzeile x={200} y={570}>
        der Saft staut sich zurück
      </Unterzeile>
      <Zeiger von={[214, 514]} nach={[198, 436]} />

      {/* Alkohol */}
      <Folge ab={3.6}>
        <path d="M64 606 L124 606 C124 646 110 664 94 664 C78 664 64 646 64 606 Z" {...KONTUR} fill={F.kupfer} />
        <path d="M94 664 L94 694 M72 696 L116 696" {...KONTUR} />
        <Etikett x={150} y={646}>
          Alkohol
        </Etikett>
        <Unterzeile x={150} y={676}>
          zweithäufigste Ursache
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
