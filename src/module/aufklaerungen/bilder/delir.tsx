import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Delir: Die Klarheit schwankt über den Tag und bricht abends und nachts ein (die Kurve zeichnet
// sich in Bewegung von links nach rechts). Darunter die zwei Formen: unruhig oder still.

const L = 110; // linker Rand des Diagramms
const R = 660;
const OBEN = 150;
const UNTEN = 390;
const KURVE =
  'M120 200 C160 180 180 250 215 235 S260 170 300 200 S345 300 385 270 S430 210 465 300 S520 370 560 330 S610 290 650 360';

function Kopf({ x, y, unruhig }: { x: number; y: number; unruhig: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="42" {...KONTUR} fill={F.creme} />
      {unruhig ? (
        <>
          <circle cx={x - 15} cy={y - 6} r="6" fill={F.tief} />
          <circle cx={x + 15} cy={y - 6} r="6" fill={F.tief} />
          <path d={`M${x - 14} ${y + 20} q7 -10 14 0 t14 0`} {...KONTUR} stroke={F.tief} strokeWidth="3" />
          <path d={`M${x - 66} ${y - 30} l-14 -10 M${x - 72} ${y} l-18 0 M${x + 66} ${y - 30} l14 -10 M${x + 72} ${y} l18 0`} stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d={`M${x - 22} ${y - 6} q7 6 14 0 M${x + 8} ${y - 6} q7 6 14 0`} {...KONTUR} stroke={F.tief} strokeWidth="3" />
          <path d={`M${x - 10} ${y + 20} l20 0`} {...KONTUR} stroke={F.tief} strokeWidth="3" />
        </>
      )}
    </g>
  );
}

export default function Delir() {
  return (
    <Zeichnung titel="Beim Delir schwankt die Klarheit über den Tag: klare Stunden wechseln mit verwirrten, abends und nachts ist es am schlimmsten. Manche Betroffene sind unruhig, andere still und schläfrig; das stille Delir wird leicht übersehen.">
      <Etikett x={360} y={70} anker="middle">
        Auf und Ab über den Tag
      </Etikett>
      <Unterzeile x={360} y={102} anker="middle">
        beginnt plötzlich, in Stunden bis Tagen
      </Unterzeile>

      {/* Nacht rechts */}
      <rect x="470" y={OBEN} width={R - 470} height={UNTEN - OBEN} rx="10" fill={F.tief} opacity="0.55" />
      <path d={`M${L} ${OBEN} L${L} ${UNTEN} L${R} ${UNTEN}`} {...KONTUR} />
      <circle cx="170" cy="424" r="13" fill={F.kupferHell} />
      <path d="M572 410 a16 16 0 1 0 10 28 a13 13 0 0 1 -10 -28 Z" fill={F.leise} />

      <Unterzeile x={L - 14} y={OBEN + 26} anker="end">
        klar
      </Unterzeile>
      <Unterzeile x={L - 14} y={UNTEN - 10} anker="end" farbe={F.kupferHell}>
        wirr
      </Unterzeile>

      <path d={`M${L} 200 L${R} 200`} stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
      <Wachsen d={KURVE} farbe={F.kupfer} breite={7} dauer={5} />

      {/* Zwei Formen */}
      <Folge ab={5}>
        <Kopf x={104} y={540} unruhig />
        <Etikett x={204} y={532}>
          Unruhig
        </Etikett>
        <Unterzeile x={204} y={562}>
          ängstlich, nestelt
        </Unterzeile>
      </Folge>
      <Folge ab={6}>
        <Kopf x={440} y={540} unruhig={false} />
        <Etikett x={494} y={532}>
          Still, schläfrig
        </Etikett>
        <Unterzeile x={494} y={562}>
          wird oft übersehen
        </Unterzeile>
      </Folge>

      <Etikett x={360} y={670} anker="middle" farbe={F.kupferHell}>
        Abends und nachts am schlimmsten
      </Etikett>
    </Zeichnung>
  );
}
