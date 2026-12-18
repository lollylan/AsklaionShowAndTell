import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const OBEN = 160;
const GRENZE = 240;
const UNTEN = 400;

/** Pigmentzellen an der Grenze von Ober- und Lederhaut, x-Werte innerhalb eines Schnitts. */
const ZELLEN = [45, 115, 185, 255];
/** Farbkörnchen in der Oberhaut, relativ zum Schnitt. */
const KOERNCHEN: [number, number][] = [
  [30, 186],
  [70, 204],
  [100, 180],
  [140, 196],
  [170, 214],
  [205, 184],
  [240, 202],
  [275, 188],
  [60, 222],
  [222, 226],
];

function Schnitt({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y={GRENZE} width="300" height={UNTEN - GRENZE} fill={F.petrol} />
      <rect x={x} y={OBEN} width="300" height={GRENZE - OBEN} fill={F.petrolHell} />
      <path d={`M${x} ${OBEN} L${x + 300} ${OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Pigment({ x }: { x: number }) {
  return (
    <g>
      {KOERNCHEN.map(([kx, ky]) => (
        <circle key={`${kx}-${ky}`} cx={x + kx} cy={ky} r="5" fill={F.kupferHell} />
      ))}
      {ZELLEN.map((zx) => (
        <g key={zx}>
          <path
            d={`M${x + zx} ${GRENZE} L${x + zx - 22} ${GRENZE - 40} M${x + zx} ${GRENZE} L${x + zx} ${GRENZE - 50} M${x + zx} ${GRENZE} L${x + zx + 22} ${GRENZE - 40}`}
            stroke={F.kupfer}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <ellipse cx={x + zx} cy={GRENZE} rx="14" ry="10" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}

/** Gesunde Haut mit Pigmentzellen neben Vitiligo-Haut, in der die Abwehr die Pigmentzellen zerstört; dazu der Hinweis auf die Schilddrüse. */
export default function VitiligoUrsachen() {
  return (
    <Zeichnung titel="Zwei Schnitte durch die Haut. Links gesunde Haut: Pigmentzellen an der Grenze zur Lederhaut geben Farbkörnchen nach oben ab. Rechts Weißfleckenkrankheit: Abwehrzellen greifen die Pigmentzellen an, sie gehen verloren, die Haut bleibt weiß. Unten: oft ist auch die Schilddrüse betroffen, deshalb den TSH-Wert im Blut prüfen">
      <Etikett x={190} y={110} anker="middle">
        gesunde Haut
      </Etikett>
      <Etikett x={530} y={110} anker="middle" farbe={F.kupferHell}>
        Vitiligo
      </Etikett>

      <Schnitt x={40} />
      <Pigment x={40} />

      <Schnitt x={380} />
      <g className="vitiligo-ursachen-pigment" opacity="0">
        <Pigment x={380} />
      </g>
      <Folge ab={2.8}>
        <rect x="380" y={OBEN} width="300" height="16" fill={F.creme} />
      </Folge>
      <Folge ab={0.8}>
        {[438, 508, 578, 648].map((ax, i) => (
          <g key={ax}>
            <circle cx={ax} cy={GRENZE + 32 + (i % 2) * 18} r="15" fill={F.leise} stroke={F.linie} strokeWidth="2.5" />
            <circle cx={ax} cy={GRENZE + 32 + (i % 2) * 18} r="6" fill={F.tief} />
          </g>
        ))}
      </Folge>

      <Unterzeile x={190} y={450} anker="middle" farbe={F.linie}>
        Pigmentzellen
      </Unterzeile>
      <Zeiger von={[190, 428]} nach={[156, 246]} />

      <Folge ab={0.8}>
        <Unterzeile x={530} y={450} anker="middle" farbe={F.linie}>
          Abwehr greift an
        </Unterzeile>
        <Zeiger von={[530, 428]} nach={[512, 290]} />
      </Folge>

      {/* Schilddrüse */}
      <Folge ab={3.6}>
        <rect x="40" y="510" width="640" height="150" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <g transform="translate(140 585)">
          <path d="M-8 -6 C-20 -46 -70 -50 -70 0 C-70 40 -24 46 -8 14 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <path d="M8 -6 C20 -46 70 -50 70 0 C70 40 24 46 8 14 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <rect x="-12" y="-8" width="24" height="24" rx="6" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </g>
        <Etikett x={240} y={576}>
          oft auch Schilddrüse
        </Etikett>
        <Unterzeile x={240} y={612}>
          TSH im Blut prüfen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
