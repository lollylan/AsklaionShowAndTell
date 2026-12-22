import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Schlüssellochoperation: drei kleine Schnitte, durch einen schaut die Kamera. Der entzündete
// Wurmfortsatz wird am Ansatz abgetrennt; in Bewegung verblasst er, zurück bleibt der Umriss.

const DICKDARM =
  'M318 492 L318 290 C318 262 332 252 358 252 L522 252 C548 252 562 262 562 290 L562 440 C562 490 520 490 480 520 L462 545';
const WURM = 'M314 508 C298 528 324 546 310 570';
const SCHNITTE: [number, number][] = [
  [440, 400],
  [520, 500],
  [420, 560],
];

export default function BlinddarmentzuendungOperation() {
  return (
    <Zeichnung titel="Bauch von vorn bei der Schlüssellochoperation: drei kleine Schnitte am Nabel und im Unterbauch, durch einen führt die Kamera. Der entzündete Wurmfortsatz wird am Ansatz abgetrennt und entfernt.">
      <path d="M260 120 Q240 360 275 580 Q440 625 605 580 Q640 360 620 120 Z" {...KONTUR} fill={F.petrolDunkel} />
      <path d={DICKDARM} {...KONTUR} strokeWidth="42" opacity="0.55" />
      <path d={DICKDARM} {...KONTUR} stroke={F.petrol} strokeWidth="34" />

      {/* Wurmfortsatz: wird entfernt */}
      <path d={WURM} {...KONTUR} stroke={F.leise} strokeWidth="18" strokeDasharray="2 8" strokeLinecap="butt" opacity="0.7" />
      <g className="blinddarmentzuendung-operation-weg" opacity="0.2">
        <path d={WURM} {...KONTUR} strokeWidth="20" />
        <path d={WURM} {...KONTUR} stroke={F.kupfer} strokeWidth="12" />
      </g>
      <path d="M298 512 L332 504" {...KONTUR} stroke={F.creme} strokeWidth="5" />

      {/* Kamera durch den Nabel */}
      <Folge ab={0.4}>
        <path d="M440 400 L516 196" {...KONTUR} stroke={F.leise} strokeWidth="10" />
        <rect x="496" y="150" width="54" height="34" rx="6" transform="rotate(-70 523 167)" fill={F.leise} />
      </Folge>

      {/* drei kleine Schnitte */}
      <g stroke={F.kupferHell} strokeWidth="7" strokeLinecap="round">
        {SCHNITTE.map(([x, y]) => (
          <line key={`${x}-${y}`} x1={x - 13} y1={y} x2={x + 13} y2={y} />
        ))}
      </g>

      <Unterzeile x={440} y={90} anker="middle">
        Bauch von vorn
      </Unterzeile>

      <Unterzeile x={480} y={176} anker="end">
        Kamera
      </Unterzeile>

      <Etikett x={20} y={500}>
        Wurmfortsatz
      </Etikett>
      <Unterzeile x={20} y={530}>
        wird entfernt
      </Unterzeile>
      <Zeiger von={[204, 512]} nach={[300, 540]} />

      <Etikett x={360} y={662} anker="middle">
        Schlüssellochtechnik
      </Etikett>
      <Unterzeile x={360} y={694} anker="middle">
        drei kleine Schnitte, kleine Narben
      </Unterzeile>
    </Zeichnung>
  );
}
