import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

const BAND_X = 80;
const BAND_B = 560;
const BAND_Y = 540;

/**
 * Oben ein Kopf im Profil, bei dem Geräusche und Licht stärker ankommen; unten das Spektrum
 * von „viel Hilfe nötig“ bis „selbstständig“, auf dem Menschen an ganz verschiedenen Stellen stehen.
 */
export default function Autismus() {
  return (
    <Zeichnung titel="Oben ein Kopf im Profil: Geräusche von links und Licht von rechts kommen verstärkt an. Unten ein breites Farbband, das Autismus-Spektrum, von viel Hilfe nötig links bis selbstständig rechts; fünf Punkte zeigen Menschen an ganz verschiedenen Stellen">
      <defs>
        <linearGradient id="autismus-band" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={F.petrolDunkel} />
          <stop offset="1" stopColor={F.petrolHell} />
        </linearGradient>
      </defs>

      {/* Kopf im Profil, Blick nach rechts */}
      <path
        d="M300 400 L300 350 C252 330 236 280 240 230 C246 152 304 104 372 104 C444 104 486 156 484 220 L506 268 L486 276 L490 306 C490 328 474 334 452 332 L446 370 L446 400"
        {...KONTUR}
        strokeWidth="5"
        fill={F.petrol}
      />
      <circle cx="452" cy="206" r="7" fill={F.linie} />
      {/* Ohr */}
      <path d="M358 214 C380 206 392 230 382 250 C374 266 360 262 356 252" {...KONTUR} strokeWidth="4" fill={F.petrolHell} />

      {/* Geräusche von links */}
      <Folge ab={0.6}>
        <path d="M222 196 Q240 236 222 276" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <path d="M190 172 Q218 236 190 300" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <path d="M158 148 Q196 236 158 324" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
        <Etikett x={150} y={100} anker="middle">
          Geräusche
        </Etikett>
      </Folge>

      {/* Licht von rechts */}
      <Folge ab={1.2}>
        <circle cx="620" cy="170" r="26" fill={F.kupferHell} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((w) => (
          <line
            key={w}
            x1={620 + 34 * Math.cos((w * Math.PI) / 180)}
            y1={170 + 34 * Math.sin((w * Math.PI) / 180)}
            x2={620 + 48 * Math.cos((w * Math.PI) / 180)}
            y2={170 + 48 * Math.sin((w * Math.PI) / 180)}
            stroke={F.kupferHell}
            strokeWidth="5"
            strokeLinecap="round"
          />
        ))}
        <path d="M584 186 L478 204 M588 206 L480 214" fill="none" stroke={F.kupfer} strokeWidth="5" strokeLinecap="round" />
        <Etikett x={620} y={100} anker="middle">
          Licht
        </Etikett>
      </Folge>

      <Unterzeile x={372} y={440} anker="middle">
        Reize kommen oft stärker an
      </Unterzeile>

      {/* Spektrum */}
      <Folge ab={2.0}>
        <Etikett x={360} y={BAND_Y - 26} anker="middle">
          Autismus-Spektrum
        </Etikett>
        <rect x={BAND_X} y={BAND_Y} width={BAND_B} height="44" rx="22" fill="url(#autismus-band)" stroke={F.linie} strokeWidth="3" />
        {[0.1, 0.32, 0.5, 0.71, 0.9].map((t) => (
          <circle key={t} cx={BAND_X + t * BAND_B} cy={BAND_Y + 22} r="12" fill={F.creme} stroke={F.tief} strokeWidth="3" />
        ))}
        <Unterzeile x={BAND_X} y={BAND_Y + 84}>
          viel Hilfe nötig
        </Unterzeile>
        <Unterzeile x={BAND_X + BAND_B} y={BAND_Y + 84} anker="end">
          selbstständig
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
