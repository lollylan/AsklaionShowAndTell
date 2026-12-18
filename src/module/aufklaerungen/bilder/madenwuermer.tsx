import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

/** Ein Madenwurm als dünner weißer Faden mit spitzem Schwanzende. */
export function Wurm({ d, breite = 10 }: { d: string; breite?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke={F.tief} strokeWidth={breite + 4} strokeLinecap="round" />
      <path d={d} fill="none" stroke={F.creme} strokeWidth={breite} strokeLinecap="round" />
    </g>
  );
}

/** Madenwürmer unter der Lupe, nachts Juckreiz, Nachweis mit dem Klebestreifen. */
export default function Madenwuermer() {
  return (
    <Zeichnung titel="Unter einer Lupe drei kleine weiße Würmer, dünn wie ein Faden, etwa einen Zentimeter lang. Oben rechts ein Mond: der Juckreiz am After kommt vor allem nachts. Unten ein Klebestreifen: der Test morgens vor dem Waschen">
      {/* Lupe */}
      <path d="M366 400 L440 474" {...KONTUR} strokeWidth="26" />
      <path d="M366 400 L440 474" {...KONTUR} stroke={F.petrol} strokeWidth="18" />
      <circle cx="250" cy="280" r="160" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="6" />
      <g className="madenwuermer-wuermer">
        <Wurm d="M150 240 C180 200 220 260 260 220 C290 190 320 210 336 196" />
        <Wurm d="M160 330 C200 300 230 350 270 320 C300 296 330 320 350 300" />
        <Wurm d="M200 400 C230 370 260 400 290 380" breite={8} />
      </g>
      <Etikett x={250} y={80} anker="middle">
        Madenwürmer
      </Etikett>
      <Unterzeile x={220} y={494} anker="middle">
        etwa einen Zentimeter lang
      </Unterzeile>

      {/* Nacht */}
      <Folge ab={1.0}>
        <path d="M600 110 A60 60 0 1 0 650 210 A48 48 0 1 1 600 110 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" />
        <path d="M520 104 L520 124 M510 114 L530 114 M680 260 L680 276 M672 268 L688 268" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
        <Etikett x={600} y={316} anker="middle" farbe={F.kupferHell}>
          nachts Juckreiz
        </Etikett>
        <Unterzeile x={600} y={348} anker="middle">
          am After
        </Unterzeile>
      </Folge>

      {/* Klebestreifen-Test */}
      <Folge ab={2.0}>
        <rect x="420" y="530" width="250" height="64" rx="6" fill={F.petrolHell} opacity="0.55" stroke={F.linie} strokeWidth="3" />
        <path d="M420 530 L400 548 L420 562 L400 578 L420 594" fill="none" stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <path d="M670 530 L690 548 L670 562 L690 578 L670 594" fill="none" stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        {[
          [500, 556],
          [520, 568],
          [560, 552],
          [590, 572],
        ].map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx="6" ry="4" fill={F.creme} />
        ))}
        <Etikett x={340} y={562} anker="end">
          Klebestreifen
        </Etikett>
        <Unterzeile x={340} y={596} anker="end">
          morgens vor dem Waschen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
