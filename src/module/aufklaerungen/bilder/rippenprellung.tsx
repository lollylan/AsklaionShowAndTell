import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Brustkorb von vorn: Brustbein, Rippen, dahinter die Lunge, unter den unteren Rippen Leber und
// Milz. Auf einer Seite eine geprellte Stelle (Kupferfleck), auf der anderen ein Rippenbruch
// (Spalt in der Rippe). In Bewegung erscheinen erst die Prellung, dann der Bruch.

const MITTE = 360;
const RIPPEN = [0, 1, 2, 3, 4, 5, 6];

/** Stützpunkte einer Rippe; seite −1 = im Bild links, +1 = im Bild rechts. */
function rippe(i: number, seite: number): [number, number][] {
  const y = 180 + i * 42;
  const w = 150 + i * 13;
  return [
    [MITTE + seite * 18, y],
    [MITTE + seite * w * 0.55, y - 36],
    [MITTE + seite * (w + 22), y - 4],
    [MITTE + seite * w, y + 62],
  ];
}

function pfad(p: [number, number][]): string {
  return `M${p[0]} C${p[1]} ${p[2]} ${p[3]}`;
}

/** Punkt auf der Rippe, t von 0 (Brustbein) bis 1 (Flanke). */
function punkt(p: [number, number][], t: number): [number, number] {
  const u = 1 - t;
  const f = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1].map((k) => p.reduce((s, q, j) => s + q[k] * f[j], 0)) as [number, number];
}

export default function Rippenprellung() {
  const prellung = punkt(rippe(3, -1), 0.72);
  const bruch = punkt(rippe(4, 1), 0.7);
  return (
    <Zeichnung titel="Brustkorb von vorn mit Brustbein und Rippen, dahinter die Lunge, unter den unteren Rippen Leber und Milz. Auf einer Seite ist eine Stelle geprellt, auf der anderen ist eine Rippe gebrochen.">
      {/* Lunge */}
      <path d="M338 170 C250 150 200 250 196 380 C196 430 300 440 338 410 Z" fill={F.petrolHell} opacity="0.8" />
      <path d="M382 170 C470 150 520 250 524 380 C524 430 420 440 382 410 Z" fill={F.petrolHell} opacity="0.8" />
      {/* Leber (im Bild links) und Milz (im Bild rechts) */}
      <path d="M150 440 C210 400 330 410 372 440 C330 500 200 520 150 490 Z" fill={F.petrol} stroke={F.leise} strokeWidth="3" />
      <ellipse cx="540" cy="462" rx="40" ry="26" fill={F.petrol} stroke={F.leise} strokeWidth="3" transform="rotate(-30 540 462)" />

      {/* Brustbein und Rippen */}
      <rect x={MITTE - 20} y="150" width="40" height="250" rx="16" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      {RIPPEN.map((i) =>
        [-1, 1].map((s) => (
          <g key={`${i}${s}`}>
            <path d={pfad(rippe(i, s))} fill="none" stroke={F.tief} strokeWidth="20" strokeLinecap="round" opacity="0.5" />
            <path d={pfad(rippe(i, s))} fill="none" stroke={F.creme} strokeWidth="13" strokeLinecap="round" />
          </g>
        )),
      )}

      {/* Prellung */}
      <Folge ab={0.8} von={0}>
        <circle cx={prellung[0]} cy={prellung[1]} r="40" fill={F.kupfer} opacity="0.45" />
        <circle cx={prellung[0]} cy={prellung[1]} r="22" fill={F.kupfer} opacity="0.7" />
      </Folge>

      {/* Bruch: Spalt in der Rippe */}
      <Folge ab={2} von={0}>
        <circle cx={bruch[0]} cy={bruch[1]} r="34" fill={F.kupfer} opacity="0.4" />
        <path d={`M${bruch[0] - 12} ${bruch[1] - 16} l10 10 l-10 8 l12 14`} fill="none" stroke={F.tief} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${bruch[0] - 12} ${bruch[1] - 16} l10 10 l-10 8 l12 14`} fill="none" stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Folge>

      <Etikett x={50} y={80} farbe={F.kupferHell}>
        Prellung
      </Etikett>
      <Unterzeile x={50} y={110}>
        Rippe heil, Gewebe gequetscht
      </Unterzeile>
      <Zeiger von={[110, 122]} nach={[prellung[0] - 8, prellung[1] - 26]} />

      <Etikett x={670} y={80} anker="end" farbe={F.kupferHell}>
        Bruch
      </Etikett>
      <Zeiger von={[630, 92]} nach={[bruch[0] + 10, bruch[1] - 30]} />

      <Unterzeile x={440} y={110} anker="middle">
        Lunge
      </Unterzeile>
      <Zeiger von={[440, 122]} nach={[440, 200]} />

      <Unterzeile x={110} y={590} anker="middle">
        Leber
      </Unterzeile>
      <Zeiger von={[130, 566]} nach={[200, 480]} />
      <Unterzeile x={610} y={590} anker="middle">
        Milz
      </Unterzeile>
      <Zeiger von={[600, 566]} nach={[548, 470]} />

      <Etikett x={360} y={650} anker="middle">
        Tut beides ähnlich weh
      </Etikett>
      <Unterzeile x={360} y={682} anker="middle">
        vor allem beim Atmen, Husten und Lachen
      </Unterzeile>
    </Zeichnung>
  );
}
