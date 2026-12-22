import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Die vier Warnzeichen einer Sepsis als Kacheln: Denken, Atmung, Puls, Befinden.
// In Bewegung erscheinen die Kacheln nacheinander.

const KACHELN: [number, number][] = [
  [190, 222],
  [530, 222],
  [190, 470],
  [530, 470],
];

function Kachel({ x, y }: { x: number; y: number }) {
  return <rect x={x - 150} y={y - 112} width="300" height="224" rx="18" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />;
}

export default function SepsisWarnzeichen() {
  const [[ax, ay], [bx, by], [cx, cy], [dx, dy]] = KACHELN;
  return (
    <Zeichnung titel="Vier Warnzeichen einer Sepsis bei einer Infektion: neue Verwirrtheit, schnelle Atmung, Herzrasen und das Gefühl, sterbenskrank zu sein. Dann sofort den Notruf 112 wählen.">
      <Etikett x={360} y={66} anker="middle">
        Infektion – und dazu
      </Etikett>

      <Folge ab={0.3}>
        <Kachel x={ax} y={ay} />
        {/* Kopf mit Wirbel */}
        <circle cx={ax} cy={ay - 36} r="46" {...KONTUR} fill={F.petrol} />
        <path d={`M${ax} ${ay - 36} c10 -6 16 6 6 12 c-14 8 -28 -6 -18 -22 c12 -18 40 -8 38 14`} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
      </Folge>
      <Folge ab={1.1}>
        <Kachel x={bx} y={by} />
        {/* Lunge mit Atemstrichen */}
        <path d={`M${bx - 8} ${by - 78} C${bx - 44} ${by - 78} ${bx - 56} ${by - 30} ${bx - 56} ${by + 6} C${bx - 36} ${by + 16} ${bx - 16} ${by + 10} ${bx - 8} ${by} Z`} {...KONTUR} fill={F.petrol} />
        <path d={`M${bx + 8} ${by - 78} C${bx + 44} ${by - 78} ${bx + 56} ${by - 30} ${bx + 56} ${by + 6} C${bx + 36} ${by + 16} ${bx + 16} ${by + 10} ${bx + 8} ${by} Z`} {...KONTUR} fill={F.petrol} />
        <g stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round">
          <path d={`M${bx + 78} ${by - 60} l28 0 M${bx + 78} ${by - 36} l40 0 M${bx + 78} ${by - 12} l28 0`} />
          <path d={`M${bx - 78} ${by - 60} l-28 0 M${bx - 78} ${by - 36} l-40 0 M${bx - 78} ${by - 12} l-28 0`} />
        </g>
      </Folge>
      <Folge ab={1.9}>
        <Kachel x={cx} y={cy} />
        {/* Herz mit schnellem Pulsschlag */}
        <path
          d={`M${cx} ${cy + 6} C${cx - 70} ${cy - 40} ${cx - 40} ${cy - 96} ${cx} ${cy - 60} C${cx + 40} ${cy - 96} ${cx + 70} ${cy - 40} ${cx} ${cy + 6} Z`}
          {...KONTUR}
          fill={F.kupfer}
        />
        <path d={`M${cx - 120} ${cy - 36} l60 0 l12 -26 l16 52 l14 -40 l10 14 l16 0 l12 -26 l16 52 l14 -40 l10 14 l30 0`} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Folge>
      <Folge ab={2.7}>
        <Kachel x={dx} y={dy} />
        {/* Liegender Mensch */}
        <path d={`M${dx - 110} ${dy + 6} L${dx + 110} ${dy + 6}`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <path d={`M${dx - 104} ${dy + 6} l0 22 M${dx + 104} ${dy + 6} l0 22`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <rect x={dx - 44} y={dy - 36} width="146" height="38" rx="16" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <circle cx={dx - 72} cy={dy - 24} r="24" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      </Folge>

      <Etikett x={ax} y={ay + 62} anker="middle">
        Verwirrt
      </Etikett>
      <Unterzeile x={ax} y={ay + 92} anker="middle">
        benommen, schläfrig
      </Unterzeile>
      <Etikett x={bx} y={by + 62} anker="middle">
        Schnelle Atmung
      </Etikett>
      <Unterzeile x={bx} y={by + 92} anker="middle">
        Atemnot
      </Unterzeile>
      <Etikett x={cx} y={cy + 62} anker="middle">
        Herzrasen
      </Etikett>
      <Unterzeile x={cx} y={cy + 92} anker="middle">
        niedriger Blutdruck
      </Unterzeile>
      <Etikett x={dx} y={dy + 62} anker="middle">
        Sterbenskrank
      </Etikett>
      <Unterzeile x={dx} y={dy + 92} anker="middle">
        wie noch nie
      </Unterzeile>

      <Etikett x={360} y={656} anker="middle" farbe={F.kupferHell}>
        Sofort 112
      </Etikett>
    </Zeichnung>
  );
}
