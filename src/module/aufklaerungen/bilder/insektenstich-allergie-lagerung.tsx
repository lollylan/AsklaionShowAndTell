import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

/** Dicker Strich mit hellem Rand: Rumpf, Arm oder Bein einer Figur. */
function Glied({ d, b }: { d: string; b: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke={F.linie} strokeWidth={b + 8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={F.petrol} strokeWidth={b} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/**
 * Lagerung bei Anaphylaxie: bei Schwindel hinlegen und die Beine hoch, bei Atemnot aufrecht
 * sitzen; in jedem Fall 112.
 */
export default function InsektenstichAllergieLagerung() {
  return (
    <Zeichnung titel="Oben eine liegende Person mit hochgelegten Beinen: bei Schwindel hinlegen, Beine hoch. In der Mitte eine Person, die aufrecht auf einem Stuhl sitzt: bei Atemnot aufrecht sitzen. Unten hervorgehoben: immer 112 rufen">
      {/* Liegen, Beine hoch */}
      <Folge ab={0.4}>
        <line x1="40" y1="272" x2="460" y2="272" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <rect x="350" y="188" width="90" height="84" rx="8" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
        <Glied d="M250 246 L330 196 L430 172" b={30} />
        <Glied d="M110 246 L250 246" b={40} />
        <Glied d="M128 252 L210 256" b={18} />
        <circle cx="76" cy="238" r="26" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <Etikett x={480} y={168}>
          Schwindel
        </Etikett>
        <Unterzeile x={480} y={202}>
          hinlegen,
        </Unterzeile>
        <Unterzeile x={480} y={232}>
          Beine hoch
        </Unterzeile>
      </Folge>

      {/* Sitzen */}
      <Folge ab={1.6}>
        <line x1="40" y1="600" x2="300" y2="600" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <path d="M80 370 L80 598 M80 508 L200 508 L200 598" fill="none" stroke={F.leise} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Glied d="M126 496 L226 496 L226 584" b={28} />
        <Glied d="M122 420 L122 496" b={40} />
        <Glied d="M126 428 L176 476" b={18} />
        <circle cx="122" cy="378" r="26" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path d="M160 360 Q176 372 164 388 M178 348 Q200 372 182 398" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={320} y={470}>
          Atemnot
        </Etikett>
        <Unterzeile x={320} y={504}>
          aufrecht sitzen
        </Unterzeile>
      </Folge>

      {/* 112 */}
      <Folge ab={2.8}>
        <rect x="40" y="630" width="640" height="70" rx="20" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={674} anker="middle" farbe={F.kupferHell}>
          immer 112 rufen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
