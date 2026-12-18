import { Etikett, F, Fluss, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const LINKS = 60;
const RECHTS = 660;
const RING_X = 330;
const RING_B = 72;

/** Längsschnitt: Sehne in ihrer Scheide, darüber das Ringband. Mitte bei y = c. */
function Sehnenweg({ c, knoten, id }: { c: number; knoten: boolean; id: string }) {
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={LINKS} y={c - 60} width={RECHTS - LINKS} height="120" />
        </clipPath>
      </defs>
      {/* Knochen darunter, an ihm ist das Ringband befestigt */}
      <rect x={LINKS} y={c + 36} width={RECHTS - LINKS} height="30" rx="6" fill={F.leise} opacity="0.45" />
      {/* Sehnenscheide */}
      <rect x={LINKS} y={c - 30} width={RECHTS - LINKS} height="60" fill={F.petrolDunkel} />
      <path d={`M${LINKS} ${c - 30} H${RECHTS} M${LINKS} ${c + 30} H${RECHTS}`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {/* Sehne, bei Bewegung gleitet sie samt Knötchen hin und her */}
      <g clipPath={`url(#${id})`}>
        <g className={knoten ? 'schnellender-finger-sehne' : undefined}>
          <rect x={LINKS - 200} y={c - 14} width={RECHTS - LINKS + 400} height="28" rx="14" fill={F.creme} />
          {knoten && <ellipse cx="288" cy={c} rx="32" ry="27" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />}
        </g>
      </g>
      {/* Ringband */}
      <rect
        x={RING_X}
        y={c - 44}
        width={RING_B}
        height="104"
        rx="12"
        fill={F.petrol}
        opacity="0.9"
        stroke={F.linie}
        strokeWidth="4"
      />
    </g>
  );
}

/** Schnellender Finger: oben gleitet die Sehne frei durch das Ringband, unten hakt ein Knötchen davor. */
export default function SchnellenderFinger() {
  return (
    <Zeichnung titel="Längsschnitt durch die Beugesehne am Übergang von Hohlhand zu Finger. Oben gesund: die Sehne gleitet frei durch das Ringband. Unten beim schnellenden Finger: ein Knötchen auf der verdickten Sehne bleibt am Ringband hängen und schnappt dann ruckartig hindurch">
      <Etikett x={LINKS} y={92}>
        gesund
      </Etikett>
      <Etikett x={RING_X + RING_B / 2} y={142} anker="middle">
        Ringband
      </Etikett>
      <Sehnenweg c={210} knoten={false} id="schnellender-finger-clip-oben" />
      <Fluss d={`M${LINKS + 10} 210 H${RECHTS - 10}`} farbe={F.petrolHell} breite={8} dauer={1.2} />
      <Unterzeile x={170} y={166} anker="middle">
        Sehne
      </Unterzeile>
      <Zeiger von={[170, 174]} nach={[170, 206]} />
      <Pfeil d="M450 312 H600" farbe={F.leise} breite={4} />
      <Unterzeile x={525} y={350} anker="middle">
        gleitet frei
      </Unterzeile>

      <Etikett x={LINKS} y={420} farbe={F.kupferHell}>
        schnellender Finger
      </Etikett>
      <Sehnenweg c={520} knoten id="schnellender-finger-clip-unten" />
      <Unterzeile x={250} y={466} anker="middle" farbe={F.kupferHell}>
        Knötchen hakt
      </Unterzeile>
      <Zeiger von={[270, 474]} nach={[284, 504]} />
    </Zeichnung>
  );
}
