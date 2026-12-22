import { Etikett, F, Fluss, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { HerzImRumpf, LeberImRumpf, MagenImRumpf, PankreasImRumpf, Rumpf } from './after-leber-teile';

/** Eisenablagerungen als kleine Körner [x, y]. */
function Eisen({ punkte }: { punkte: [number, number][] }) {
  return (
    <g fill={F.kupfer} stroke={F.kupferHell} strokeWidth="2">
      {punkte.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />
      ))}
    </g>
  );
}

/** Oberkörper mit den Organen, in denen sich das überschüssige Eisen ablagert. */
export default function Haemochromatose() {
  return (
    <Zeichnung titel="Oberkörper von vorn: Der Darm nimmt zu viel Eisen auf. Es lagert sich als Körnchen in Leber, Herz, Bauchspeicheldrüse, Gelenken und Haut ab und führt dort zu Leberzirrhose, Herzschwäche, Diabetes, Gelenkschmerzen vor allem der Finger und bräunlicher Haut">
      <Rumpf>
        <MagenImRumpf />
        {/* Darm, aus dem das Eisen kommt */}
        <path
          d="M300 520 C300 496 420 496 420 520 C420 544 300 540 300 564 C300 588 420 584 420 608 C420 632 320 630 300 650"
          fill="none"
          stroke={F.petrolHell}
          strokeWidth="14"
          strokeLinecap="round"
        />
        <Fluss d="M330 500 C312 470 314 440 322 410" farbe={F.kupferHell} breite={6} dauer={2.2} />
        <LeberImRumpf />
        <HerzImRumpf />
        <PankreasImRumpf />

        <Folge ab={0.8}>
          <Eisen
            punkte={[
              [296, 364],
              [316, 356],
              [338, 362],
              [360, 364],
              [302, 384],
              [324, 378],
              [300, 400],
            ]}
          />
        </Folge>
        <Folge ab={1.8}>
          <Eisen
            punkte={[
              [372, 254],
              [394, 254],
              [384, 272],
            ]}
          />
        </Folge>
        <Folge ab={2.8}>
          <Eisen
            punkte={[
              [350, 446],
              [374, 442],
              [400, 436],
            ]}
          />
        </Folge>
      </Rumpf>

      {/* Gelenk: zwei Knochenenden */}
      <Folge ab={3.8}>
        <g transform="translate(596 560)">
          <path d="M-70 -12 L-22 -12 C-6 -22 6 -8 4 0 C6 8 -6 22 -22 12 L-70 12 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <path d="M70 -12 L26 -12 C16 -18 10 -8 12 0 C10 8 16 18 26 12 L70 12 Z" fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <Eisen
            punkte={[
              [8, -14],
              [8, 0],
              [8, 14],
            ]}
          />
        </g>
      </Folge>

      <Etikett x={20} y={316}>
        Leberzirrhose
      </Etikett>
      <Unterzeile x={20} y={346}>
        Leber
      </Unterzeile>
      <Zeiger von={[90, 356]} nach={[290, 374]} />

      <Etikett x={700} y={216} anker="end">
        Herzschwäche
      </Etikett>
      <Unterzeile x={700} y={246} anker="end">
        Herz
      </Unterzeile>
      <Zeiger von={[640, 252]} nach={[404, 262]} />

      <Etikett x={700} y={396} anker="end">
        Diabetes
      </Etikett>
      <Unterzeile x={700} y={426} anker="end">
        Bauchspeicheldrüse
      </Unterzeile>
      <Zeiger von={[496, 430]} nach={[416, 434]} />

      <Etikett x={700} y={626} anker="end">
        Gelenke
      </Etikett>
      <Unterzeile x={700} y={656} anker="end">
        Schmerzen, oft Finger
      </Unterzeile>

      <Etikett x={20} y={186}>
        Haut
      </Etikett>
      <Unterzeile x={20} y={216}>
        wird bräunlich
      </Unterzeile>
      <Zeiger von={[106, 174]} nach={[274, 198]} />

      <Etikett x={20} y={536} farbe={F.kupferHell}>
        zu viel Eisen
      </Etikett>
      <Unterzeile x={20} y={566}>
        aus dem Darm
      </Unterzeile>
      <Zeiger von={[170, 556]} nach={[306, 520]} />
    </Zeichnung>
  );
}
