import type { CSSProperties, ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { KoerperVorn, Wespe } from './seele-weitere-teile';

const REIHEN = [130, 350, 570];
const TX = 330;

/** Unterarm waagerecht um die Mitte einer Reihe. */
function Arm({ y, children }: { y: number; children?: ReactNode }) {
  return (
    <g>
      <rect x="50" y={y - 32} width="240" height="64" rx="32" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {children}
    </g>
  );
}

/** Schwellung, die in Bewegung aufquillt. */
function Schwellung({ ab, children }: { ab: number; children: ReactNode }) {
  return (
    <g className="insektenstich-allergie-schwellung-form" style={{ '--zb-ab': `${ab}s` } as CSSProperties}>
      {children}
    </g>
  );
}

const QUADDELN: [number, number][] = [
  [262, 300], [258, 370], [456, 290], [462, 370], [330, 240], [392, 262], [316, 330], [404, 350],
  [350, 410], [330, 520], [396, 580], [312, 620], [360, 300],
];

/**
 * Drei Stufen nach einem Insektenstich: normale kleine Schwellung, große Lokalreaktion und
 * – hervorgehoben – die allergische Allgemeinreaktion am ganzen Körper.
 */
export default function InsektenstichAllergie() {
  return (
    <Zeichnung titel="Drei Reihen: oben ein Arm mit kleiner Schwellung, normal, nach ein bis zwei Tagen vorbei; in der Mitte ein Arm mit großer Schwellung von mehr als zehn Zentimetern, die große Lokalreaktion; unten, hervorgehoben, ein Körper mit Quaddeln überall, die Allgemeinreaktion, ein Notfall">
      <g transform="translate(250 64)">
        <Wespe />
      </g>

      <Folge ab={0.3}>
        <Arm y={REIHEN[0]}>
          <Schwellung ab={0.6}>
            <circle cx="170" cy={REIHEN[0]} r="18" fill={F.kupferHell} opacity="0.85" />
          </Schwellung>
          <circle cx="170" cy={REIHEN[0]} r="4" fill={F.kupfer} />
        </Arm>
        <Etikett x={TX} y={REIHEN[0] - 6}>
          Normal
        </Etikett>
        <Unterzeile x={TX} y={REIHEN[0] + 28}>
          kleine Schwellung, 1–2 Tage
        </Unterzeile>
      </Folge>

      <line x1="40" y1="240" x2="680" y2="240" stroke={F.leise} strokeWidth="2" opacity="0.5" />

      <Folge ab={1.4}>
        <Arm y={REIHEN[1]}>
          <Schwellung ab={1.7}>
            <ellipse cx="170" cy={REIHEN[1]} rx="96" ry="44" fill={F.kupfer} opacity="0.75" />
          </Schwellung>
          <circle cx="170" cy={REIHEN[1]} r="4" fill={F.tief} />
        </Arm>
        <Etikett x={TX} y={REIHEN[1] - 6}>
          Große Lokalreaktion
        </Etikett>
        <Unterzeile x={TX} y={REIHEN[1] + 28}>
          mehr als 10 cm, einige Tage
        </Unterzeile>
      </Folge>

      <line x1="40" y1="460" x2="680" y2="460" stroke={F.leise} strokeWidth="2" opacity="0.5" />

      <Folge ab={2.6}>
        <g transform="translate(62 470) scale(0.3)">
          <KoerperVorn />
          {QUADDELN.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="20" fill={F.kupferHell} stroke={F.kupfer} strokeWidth="6" />
          ))}
        </g>
        <Etikett x={TX} y={REIHEN[2] - 6} farbe={F.kupferHell}>
          Allgemeinreaktion
        </Etikett>
        <Unterzeile x={TX} y={REIHEN[2] + 28}>
          ganzer Körper: Notfall
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
