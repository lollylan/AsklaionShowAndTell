import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const WELLE = 'M100 450 C170 440 220 150 290 150 C360 150 420 380 660 430';

/** Die Angst einer Panikattacke steigt, erreicht nach Minuten den Höhepunkt und klingt von selbst ab; darunter: einmal abklären mit EKG und Blutwerten. */
export default function PanikattackenWelle() {
  return (
    <Zeichnung titel="Kurve einer Panikattacke über einige Minuten: Die Angst steigt rasch zum Höhepunkt und klingt dann von selbst ab. Darunter: einmal abklären, mit einer EKG-Kurve und einem Blutröhrchen für EKG und Blutwerte">
      <path d="M100 100 L100 460 L660 460" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Unterzeile x={116} y={112}>
        Angst
      </Unterzeile>
      <Unterzeile x={660} y={496} anker="end">
        Minuten
      </Unterzeile>

      <Wachsen d={WELLE} farbe={F.kupfer} breite={7} dauer={4} ab={0.4} />
      <Folge ab={1.6}>
        <circle cx="290" cy="150" r="9" fill={F.kupfer} />
        <Etikett x={290} y={128} anker="middle" farbe={F.kupferHell}>
          Höhepunkt
        </Etikett>
      </Folge>
      <Folge ab={3.6}>
        <Etikett x={660} y={204} anker="end">
          klingt von selbst ab
        </Etikett>
      </Folge>

      <Folge ab={4.8}>
        <rect x="90" y="530" width="540" height="174" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <Etikett x={360} y={572} anker="middle">
          Einmal abklären
        </Etikett>
        {/* EKG-Kurve */}
        <path
          d="M150 628 L200 628 L212 614 L224 628 L236 628 L246 590 L258 660 L270 628 L300 628 L314 616 L330 628 L370 628"
          fill="none"
          stroke={F.petrolHell}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Blutröhrchen */}
        <g transform="rotate(20 500 628)">
          <rect x="482" y="588" width="36" height="84" rx="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <rect x="485" y="626" width="30" height="43" rx="13" fill={F.kupfer} />
          <rect x="478" y="580" width="44" height="16" rx="5" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        </g>
        <Unterzeile x={360} y={688} anker="middle">
          EKG und Blutwerte
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
