import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Schnitt durch die oberste Hautschicht, oben gesund, unten trocken im Alter: Der Fettfilm fehlt,
// zwischen den Hornzellen klaffen Risse, das Wasser entweicht, und die Nerven darunter werden
// gereizt. In Bewegung steigt unten das Wasser durch die Risse nach oben.

const LINKS = 60;
const BREITE = 600;

/** Hornzellen als Mauer aus zwei Reihen; mit `luecke` klaffen Spalten dazwischen. */
function Mauer({ y, luecke }: { y: number; luecke: boolean }) {
  const b = 75;
  const steine: [number, number, number][] = [];
  for (let reihe = 0; reihe < 2; reihe++) {
    for (let i = 0; i < 8; i++) {
      steine.push([LINKS + i * b + (luecke ? 9 : 2), y + reihe * 30 + 2, b - (luecke ? 18 : 4)]);
    }
  }
  return (
    <g>
      <rect x={LINKS} y={y} width={BREITE} height="62" fill={luecke ? F.tief : F.petrolDunkel} />
      {steine.map(([x, sy, w]) => (
        <rect key={`${x}-${sy}`} x={x} y={sy} width={w} height="26" rx="6" fill={F.petrolHell} />
      ))}
    </g>
  );
}

function Tropfen({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y - 11} C${x + 9} ${y} ${x + 8} ${y + 9} ${x} ${y + 9} C${x - 8} ${y + 9} ${x - 9} ${y} ${x} ${y - 11} Z`} fill={F.linie} opacity="0.9" />;
}

const OBEN = 150;
const UNTEN = 450;
const RISSE = [135, 285, 435, 585];

export default function JuckreizTrockeneHaut() {
  return (
    <Zeichnung titel="Zwei Schnitte durch die oberste Hautschicht. Oben gesunde Haut: Ein Fettfilm liegt dicht auf den Hornzellen und hält das Wasser in der Haut. Unten trockene Haut im Alter: Der Fettfilm fehlt, zwischen den Hornzellen sind Risse, das Wasser entweicht, und die Nerven werden gereizt – es juckt.">
      {/* gesund */}
      <Etikett x={LINKS} y={70}>
        Gesunde Haut
      </Etikett>
      <Unterzeile x={LINKS} y={102}>
        Fettfilm hält das Wasser in der Haut
      </Unterzeile>
      <rect x={LINKS} y={OBEN + 62} width={BREITE} height="88" rx="8" fill={F.petrol} />
      <Mauer y={OBEN} luecke={false} />
      <path d={`M${LINKS} ${OBEN - 5} L${LINKS + BREITE} ${OBEN - 5}`} stroke={F.creme} strokeWidth="10" strokeLinecap="round" />
      {[110, 200, 290, 380, 470, 560, 620].map((x, i) => (
        <Tropfen key={x} x={x} y={OBEN + 96 + (i % 2) * 24} />
      ))}
      <Zeiger von={[560, 110]} nach={[560, OBEN - 5]} />
      <Etikett x={660} y={102} anker="end">
        Fettfilm
      </Etikett>

      {/* trocken */}
      <Etikett x={LINKS} y={370} farbe={F.kupferHell}>
        Trockene Haut im Alter
      </Etikett>
      <Unterzeile x={LINKS} y={402}>
        Fettfilm fehlt, Wasser entweicht
      </Unterzeile>
      <rect x={LINKS} y={UNTEN + 62} width={BREITE} height="88" rx="8" fill={F.petrol} />
      <Mauer y={UNTEN} luecke />
      <path d={`M${LINKS} ${UNTEN - 5} L${LINKS + BREITE} ${UNTEN - 5}`} stroke={F.creme} strokeWidth="6" strokeLinecap="round" strokeDasharray="26 124" opacity="0.7" />
      {[200, 500].map((x) => (
        <Tropfen key={x} x={x} y={UNTEN + 112} />
      ))}
      {RISSE.map((x, i) => (
        <g key={x}>
          <Pfeil d={`M${x} ${UNTEN + 54} L${x} ${UNTEN - 34}`} farbe={F.linie} breite={4} />
          <Fluss d={`M${x} ${UNTEN + 100} L${x} ${UNTEN - 34}`} dauer={1.8} ab={i * 0.3} />
        </g>
      ))}
      {/* Nerv */}
      <Folge ab={2.4} von={0.25}>
        <path d={`M360 ${UNTEN + 150} C350 ${UNTEN + 120} 372 ${UNTEN + 100} 360 ${UNTEN + 70}`} fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <circle cx="360" cy={UNTEN + 68} r="11" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
      </Folge>

      <Etikett x={LINKS} y={660} farbe={F.kupferHell}>
        Nerven gereizt: es juckt
      </Etikett>
      <Zeiger von={[330, 636]} nach={[352, UNTEN + 84]} />
      <Etikett x={660} y={660} anker="end">
        Risse
      </Etikett>
      <Zeiger von={[624, 636]} nach={[585, UNTEN + 40]} />
    </Zeichnung>
  );
}
