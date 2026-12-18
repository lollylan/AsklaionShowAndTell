import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Amsler-Gitter zweimal: links so, wie ein gesundes Auge es sieht, rechts mit verbogenen
// Linien und einem grauen Fleck in der Mitte, wie bei einer kranken Makula.

const H = 125; // halbe Kantenlänge
const N = 10; // Kästchen je Seite
const LINKS: [number, number] = [190, 340];
const RECHTS: [number, number] = [530, 340];

/** Verschiebung eines Punkts zur Mitte hin, stark nahe der Mitte, außen null. */
function verbiege(x: number, y: number): [number, number] {
  const r2 = x * x + y * y;
  const k = 0.32 * Math.exp(-r2 / (2 * 42 * 42));
  return [x * (1 - k) + 6 * Math.sin(y / 18) * Math.exp(-r2 / 5000), y * (1 - k)];
}

function linien(krumm: boolean) {
  const pfade: string[] = [];
  for (let i = 0; i <= N; i++) {
    const c = -H + (2 * H * i) / N;
    const senk: string[] = [];
    const waag: string[] = [];
    for (let j = 0; j <= 40; j++) {
      const t = -H + (2 * H * j) / 40;
      const [ax, ay] = krumm ? verbiege(c, t) : [c, t];
      const [bx, by] = krumm ? verbiege(t, c) : [t, c];
      senk.push(`${j ? 'L' : 'M'}${ax.toFixed(1)} ${ay.toFixed(1)}`);
      waag.push(`${j ? 'L' : 'M'}${bx.toFixed(1)} ${by.toFixed(1)}`);
    }
    pfade.push(senk.join(' '), waag.join(' '));
  }
  return pfade;
}

const GERADE = linien(false);
const KRUMM = linien(true);

function Gitter({ pfade }: { pfade: string[] }) {
  return (
    <g fill="none" stroke={F.linie} strokeWidth="2.5" strokeLinejoin="round">
      {pfade.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  );
}

/** Amsler-Gitter: gesund mit geraden Linien, bei kranker Makula verbogen mit Fleck. */
export default function MakuladegenerationAmsler() {
  return (
    <Zeichnung titel="Zwei Gitter mit Punkt in der Mitte: links sind alle Linien gerade; rechts sind die Linien in der Mitte verbogen und ein grauer Fleck verdeckt einen Teil – so fällt eine kranke Makula auf">
      <defs>
        <filter id="makuladegeneration-amsler-weich" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g transform={`translate(${LINKS[0]} ${LINKS[1]})`}>
        <rect x={-H} y={-H} width={2 * H} height={2 * H} fill={F.tief} />
        <Gitter pfade={GERADE} />
        <circle cx="0" cy="0" r="7" fill={F.creme} />
      </g>

      <g transform={`translate(${RECHTS[0]} ${RECHTS[1]})`}>
        <rect x={-H} y={-H} width={2 * H} height={2 * H} fill={F.tief} />
        <g className="makuladegeneration-amsler-gerade" opacity="0">
          <Gitter pfade={GERADE} />
        </g>
        <Folge ab={1.6} von={0} dauer={2}>
          <Gitter pfade={KRUMM} />
          <circle cx="-14" cy="-10" r="34" fill={F.leise} opacity="0.85" filter="url(#makuladegeneration-amsler-weich)" />
        </Folge>
        <circle cx="0" cy="0" r="7" fill={F.creme} />
      </g>

      <Etikett x={LINKS[0]} y={180} anker="middle">
        Gesund
      </Etikett>
      <Unterzeile x={LINKS[0]} y={510} anker="middle">
        alle Linien gerade
      </Unterzeile>

      <Etikett x={RECHTS[0]} y={180} anker="middle" farbe={F.kupferHell}>
        Auffällig
      </Etikett>
      <Unterzeile x={RECHTS[0]} y={510} anker="middle">
        verbogen, grauer Fleck
      </Unterzeile>

      <Unterzeile x={360} y={620} anker="middle" farbe={F.linie}>
        Jedes Auge einzeln prüfen
      </Unterzeile>
    </Zeichnung>
  );
}
