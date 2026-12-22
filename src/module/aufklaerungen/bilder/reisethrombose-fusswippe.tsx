import { Etikett, F, Fluss, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Fußwippe im Sitzen: links die Fersen anheben (Wade spannt an), rechts die Fußspitzen anheben.
// Darunter: Wasser trinken, aufstehen und gehen, wenig Alkohol. In Bewegung wippen beide Füße
// (Keyframes in bewegung-reise.css), ruhend steht jeweils die angehobene Stellung.

const BODEN = 370;
const LINKS = 180; // Knöchel links (flach aufgestellt)
const RECHTS = 530;
const KNOECHEL = BODEN - 40;

function Bein({ x, wade }: { x: number; wade: string }) {
  const knie = KNOECHEL - 226;
  return (
    <g>
      <g stroke={F.linie} strokeLinecap="round">
        <line x1={x - 130} y1={knie} x2={x} y2={knie} strokeWidth="74" />
        <line x1={x} y1={knie} x2={x} y2={KNOECHEL} strokeWidth="66" />
      </g>
      <g stroke={F.petrol} strokeLinecap="round">
        <line x1={x - 130} y1={knie} x2={x} y2={knie} strokeWidth="66" />
        <line x1={x} y1={knie} x2={x} y2={KNOECHEL} strokeWidth="58" />
      </g>
      <ellipse cx={x - 14} cy={KNOECHEL - 118} rx="13" ry="64" fill={wade} />
      <Fluss d={`M${x + 12} ${KNOECHEL - 10} L${x + 12} ${knie + 10}`} farbe={F.creme} breite={7} dauer={1.2} />
    </g>
  );
}

function Fuss({ x }: { x: number }) {
  return (
    <path
      d={`M${x - 30} ${KNOECHEL - 8} L${x + 26} ${KNOECHEL - 8} L${x + 96} ${BODEN - 22} Q${x + 122} ${BODEN - 16} ${x + 118} ${BODEN} L${x - 34} ${BODEN} Q${x - 40} ${BODEN - 20} ${x - 30} ${KNOECHEL - 8} Z`}
      {...KONTUR}
      fill={F.petrol}
    />
  );
}

export default function ReisethromboseFusswippe() {
  const ballen: [number, number] = [LINKS + 118, BODEN];
  const ferse: [number, number] = [RECHTS - 30, BODEN];
  return (
    <Zeichnung titel="Fußwippe im Sitzen: abwechselnd die Fersen und die Fußspitzen anheben. Das spannt die Wadenmuskeln an und pumpt das Blut aus den Beinen zum Herzen. Dazu Wasser trinken, regelmäßig aufstehen und gehen, wenig Alkohol.">
      {/* Boden */}
      <path d={`M40 ${BODEN + 2} L680 ${BODEN + 2}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      {/* links: Fersen hoch */}
      <g className="reisethrombose-fusswippe-bein-l" transform="translate(26 -44)">
        <Bein x={LINKS} wade={F.kupfer} />
      </g>
      <g className="reisethrombose-fusswippe-fuss-l" transform={`translate(${ballen[0]} ${ballen[1]}) rotate(24) translate(${-ballen[0]} ${-ballen[1]})`}>
        <Fuss x={LINKS} />
      </g>
      <Pfeil d={`M${LINKS - 70} ${BODEN - 6} L${LINKS - 70} ${BODEN - 64}`} farbe={F.kupferHell} />

      {/* rechts: Fußspitzen hoch */}
      <g className="reisethrombose-fusswippe-bein-r" transform="translate(-17 -8)">
        <Bein x={RECHTS} wade={F.petrolHell} />
      </g>
      <g className="reisethrombose-fusswippe-fuss-r" transform={`translate(${ferse[0]} ${ferse[1]}) rotate(-22) translate(${-ferse[0]} ${-ferse[1]})`}>
        <Fuss x={RECHTS} />
      </g>
      <Pfeil d={`M${RECHTS + 132} ${BODEN - 26} L${RECHTS + 132} ${BODEN - 84}`} farbe={F.kupferHell} />

      <Etikett x={LINKS + 10} y={420} anker="middle" farbe={F.kupferHell}>
        Fersen hoch
      </Etikett>
      <Etikett x={RECHTS + 10} y={420} anker="middle" farbe={F.kupferHell}>
        Spitzen hoch
      </Etikett>
      <Unterzeile x={360} y={462} anker="middle">
        im Wechsel, immer wieder
      </Unterzeile>

      <path d="M60 492 L660 492" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* Wasser */}
      <path d="M102 540 L158 540 L150 620 L110 620 Z" fill={F.tief} />
      <path d="M104 560 L156 560 L150 620 L110 620 Z" fill={F.petrolHell} />
      <path d="M102 540 L158 540 L150 620 L110 620 Z" {...KONTUR} />
      <Unterzeile x={130} y={668} anker="middle" farbe={F.linie}>
        Wasser trinken
      </Unterzeile>

      {/* Gehen */}
      <circle cx="360" cy="536" r="14" {...KONTUR} fill={F.petrolHell} />
      <path d="M360 552 L356 592 L336 626 M356 592 L378 626 M358 564 L338 584 M358 564 L382 578" {...KONTUR} strokeWidth="7" />
      <Unterzeile x={360} y={668} anker="middle" farbe={F.linie}>
        aufstehen, gehen
      </Unterzeile>

      {/* wenig Alkohol */}
      <path d="M566 540 L614 540 Q614 582 590 584 Q566 582 566 540 Z" {...KONTUR} fill={F.petrol} />
      <path d="M590 584 L590 618 M572 620 L608 620" {...KONTUR} />
      <path d="M556 626 L626 536" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
      <Unterzeile x={590} y={668} anker="middle" farbe={F.linie}>
        wenig Alkohol
      </Unterzeile>
    </Zeichnung>
  );
}
