import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Vorbereitung auf das Belastungs-EKG in vier Kacheln: Sportschuhe, kleine Mahlzeit,
// Medikamente wie besprochen, bei Infekt verschieben. In Bewegung erscheinen sie nacheinander.

function Kachel({ x, y, wichtig = false }: { x: number; y: number; wichtig?: boolean }) {
  return (
    <rect
      x={x}
      y={y}
      width="300"
      height="290"
      rx="22"
      fill={F.petrolDunkel}
      stroke={wichtig ? F.kupfer : F.leise}
      strokeWidth={wichtig ? 4 : 2}
    />
  );
}

export default function BelastungsEkgVorbereitung() {
  return (
    <Zeichnung titel="Vorbereitung auf das Belastungs-EKG: Sportschuhe und bequeme Kleidung mitbringen, vorher eine kleine Mahlzeit essen, Medikamente wie besprochen nehmen, bei Infekt oder Fieber den Termin verschieben.">
      <Folge ab={0.2}>
        <Kachel x={40} y={50} />
        {/* Sportschuh */}
        <path
          d="M110 200 L110 150 Q132 142 150 152 L196 186 Q250 190 262 212 L262 226 L110 226 Z"
          fill={F.petrolHell}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M160 160 L174 150 M178 173 L192 163 M196 186 L210 176" {...KONTUR} strokeWidth={3} />
        <path d="M104 232 L268 232" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        <Etikett x={190} y={284} anker="middle">
          Sportschuhe
        </Etikett>
        <Unterzeile x={190} y={314} anker="middle">
          bequeme Kleidung
        </Unterzeile>
      </Folge>

      <Folge ab={1.2}>
        <Kachel x={380} y={50} />
        {/* Teller mit kleiner Portion */}
        <ellipse cx="530" cy="190" rx="92" ry="44" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <ellipse cx="530" cy="186" rx="58" ry="24" fill="none" stroke={F.leise} strokeWidth="2" />
        <path d="M500 190 Q512 160 536 170 Q562 164 562 190 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Etikett x={530} y={284} anker="middle">
          Kleine Mahlzeit
        </Etikett>
        <Unterzeile x={530} y={314} anker="middle">
          nicht nüchtern kommen
        </Unterzeile>
      </Folge>

      <Folge ab={2.2}>
        <Kachel x={40} y={380} />
        {/* Tablette und Kapsel */}
        <circle cx="150" cy="490" r="40" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M122 462 L178 518" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
        <g transform="rotate(-30 240 500)">
          <rect x="196" y="480" width="88" height="40" rx="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <path d="M240 480 L240 520" stroke={F.linie} strokeWidth="4" />
        </g>
        <Etikett x={190} y={614} anker="middle">
          Medikamente
        </Etikett>
        <Unterzeile x={190} y={644} anker="middle">
          wie besprochen
        </Unterzeile>
      </Folge>

      <Folge ab={3.2}>
        <Kachel x={380} y={380} wichtig />
        {/* Fieberthermometer */}
        <g transform="rotate(-35 530 490)">
          <rect x="440" y="474" width="170" height="32" rx="16" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <rect x="470" y="482" width="64" height="16" rx="4" fill={F.kupfer} />
          <path d="M610 490 L636 490" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
        </g>
        <Etikett x={530} y={614} anker="middle" farbe={F.kupferHell}>
          Infekt oder Fieber?
        </Etikett>
        <Unterzeile x={530} y={644} anker="middle">
          Termin verschieben
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
