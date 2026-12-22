import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Die Bauchspeicheldrüse liegt quer hinter dem Magen, ihr Kopf im Bogen des Zwölffingerdarms.
// In Bewegung fließt der Verdauungssaft durch den Gang in den Darm; danach erscheinen die
// Entzündungsherde in der Drüse.

const ZWOELF = 'M250 232 C170 232 150 300 150 390 C150 480 170 540 230 540';
const MAGEN =
  'M370 70 C372 130 356 170 330 196 C310 212 286 208 264 208 L264 256 C330 262 400 290 470 280 C560 266 610 190 590 130 C578 96 520 76 440 70 Z';
/** Umriss der Drüse; auch in pankreatitis-ursachen.tsx. */
export const DRUESE =
  'M200 370 C230 350 270 360 300 376 C380 370 480 340 590 320 C630 316 640 350 610 362 C520 390 420 420 320 440 C290 480 230 480 205 450 C185 430 185 390 200 370 Z';
const GANG = 'M600 340 C500 362 400 390 300 406 C260 412 230 416 180 418';
const HERDE: [number, number, number][] = [
  [236, 420, 13],
  [286, 396, 9],
  [360, 392, 11],
  [440, 372, 9],
  [520, 352, 11],
  [270, 446, 8],
];

export default function Pankreatitis() {
  return (
    <Zeichnung titel="Die Bauchspeicheldrüse liegt quer im Oberbauch hinter dem Magen. Ihr Verdauungssaft fließt durch einen Gang in den Zwölffingerdarm, ihr Insulin geht ins Blut. Bei einer Entzündung greift der Saft die Drüse selbst an.">
      {/* Magen, davor gelegen, nur angedeutet */}
      <path d={MAGEN} fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" strokeLinejoin="round" />

      {/* Zwölffingerdarm */}
      <path d={ZWOELF} {...KONTUR} strokeWidth="58" />
      <path d={ZWOELF} {...KONTUR} stroke={F.petrol} strokeWidth="50" />

      {/* Drüse mit Gang */}
      <path d={DRUESE} {...KONTUR} fill={F.petrolHell} />
      <Folge ab={3.2} von={0} dauer={1.4}>
        <g fill={F.kupfer}>
          {HERDE.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
          ))}
        </g>
      </Folge>
      <path d={GANG} {...KONTUR} stroke={F.creme} strokeWidth="5" />
      <Fluss d={GANG} farbe={F.linie} breite={8} dauer={1.6} />

      {/* Insulin ins Blut */}
      <Pfeil d="M596 366 L632 428" farbe={F.creme} />

      <Unterzeile x={470} y={170} anker="middle">
        Magen
      </Unterzeile>
      <Unterzeile x={30} y={396}>
        Darm
      </Unterzeile>

      <Etikett x={650} y={470} anker="middle">
        Insulin
      </Etikett>
      <Unterzeile x={650} y={498} anker="middle">
        ins Blut
      </Unterzeile>

      <Etikett x={440} y={548} anker="middle">
        Bauchspeicheldrüse
      </Etikett>
      <Zeiger von={[440, 520]} nach={[440, 396]} />

      <Etikett x={150} y={622}>
        Verdauungssaft
      </Etikett>
      <Zeiger von={[282, 596]} nach={[262, 414]} />

      <Folge ab={3.2}>
        <Unterzeile x={360} y={690} anker="middle" farbe={F.kupferHell}>
          Entzündung: Der Saft greift die Drüse selbst an.
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
