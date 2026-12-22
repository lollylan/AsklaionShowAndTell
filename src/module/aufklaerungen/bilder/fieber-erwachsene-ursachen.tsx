import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Oberkörper von vorn mit den häufigsten Orten eines fieberhaften Infekts: Atemwege, Haut,
// Magen und Darm, Harnwege. In Bewegung erscheinen die Orte nacheinander von oben nach unten.

function Herd({ x, y, r = 16 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 9} fill={F.kupfer} opacity="0.35" />
      <circle cx={x} cy={y} r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

export default function FieberErwachseneUrsachen() {
  return (
    <Zeichnung titel="Oberkörper von vorn. Markiert sind die häufigsten Orte eines Infekts mit Fieber: Hals, Bronchien und Lunge, die Haut, Magen und Darm, Blase und Nieren. Unten: seltener sind Rheuma, Medikamente oder ein Gerinnsel die Ursache.">
      {/* Rumpf, Hals, Kopf */}
      <path d="M90 290 Q90 262 130 254 L198 244 L262 244 L330 254 Q370 262 370 290 L370 630 L90 630 Z" {...KONTUR} fill={F.petrolDunkel} />
      <rect x="200" y="186" width="60" height="70" fill={F.petrol} />
      <path d="M200 190 L200 246 M260 190 L260 246" {...KONTUR} />
      <ellipse cx="230" cy="126" rx="62" ry="74" fill={F.petrol} stroke={F.linie} strokeWidth="4" />

      {/* Lunge, Darm und Blase angedeutet */}
      <path d="M150 300 C130 330 126 380 140 410 C170 410 200 390 208 300 Z M310 300 C330 330 334 380 320 410 C290 410 260 390 252 300 Z" fill={F.petrol} stroke={F.leise} strokeWidth="3" />
      <path d="M170 470 C170 440 290 440 290 470 C290 500 170 490 170 520 C170 548 290 548 290 520" fill="none" stroke={F.leise} strokeWidth="14" strokeLinecap="round" />
      <ellipse cx="230" cy="592" rx="30" ry="22" fill={F.petrol} stroke={F.leise} strokeWidth="3" />

      <Folge ab={0.4}>
        <Herd x={230} y={214} r={12} />
        <Herd x={286} y={356} />
        <Etikett x={430} y={210} farbe={F.kupferHell}>
          Atemwege
        </Etikett>
        <Unterzeile x={430} y={240}>
          Hals, Bronchien, Lunge
        </Unterzeile>
        <Zeiger von={[424, 202]} nach={[248, 212]} />
      </Folge>

      <Folge ab={1.6}>
        <Herd x={364} y={316} r={12} />
        <Etikett x={430} y={330} farbe={F.kupferHell}>
          Haut
        </Etikett>
        <Unterzeile x={430} y={360}>
          rot, heiß, geschwollen
        </Unterzeile>
        <Zeiger von={[424, 322]} nach={[380, 318]} />
      </Folge>

      <Folge ab={2.8}>
        <Herd x={230} y={494} />
        <Etikett x={430} y={480} farbe={F.kupferHell}>
          Magen und Darm
        </Etikett>
        <Unterzeile x={430} y={510}>
          Durchfall, Erbrechen
        </Unterzeile>
        <Zeiger von={[424, 472]} nach={[250, 492]} />
      </Folge>

      <Folge ab={4}>
        <Herd x={230} y={592} r={13} />
        <Etikett x={430} y={590} farbe={F.kupferHell}>
          Blase und Nieren
        </Etikett>
        <Unterzeile x={430} y={620}>
          Brennen, Flankenschmerz
        </Unterzeile>
        <Zeiger von={[424, 582]} nach={[248, 590]} />
      </Folge>

      <Folge ab={5.2}>
        <Unterzeile x={360} y={694} anker="middle">
          seltener: Rheuma, Medikamente, Gerinnsel
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
