import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Darm } from './ced-teile';

/** Colitis: Entzündung steigt ohne Lücke vom Enddarm durch den Dickdarm nach oben. */
const COLITIS = 'M26 196 L28 132 C36 96 100 104 100 52 L100 -100 Q100 -122 78 -122 L10 -122';

/** Wandschnitt mit drei Schichten, um (0, 0), 240 breit. Oben die Schleimhaut. */
function Wand({ crohn }: { crohn: boolean }) {
  return (
    <g>
      <rect x="-120" y="-30" width="240" height="18" fill={F.petrolHell} />
      <rect x="-120" y="-12" width="240" height="30" fill={F.petrol} />
      <rect x="-120" y="18" width="240" height="14" fill={F.petrolDunkel} />
      {crohn ? (
        <Folge ab={2.6}>
          <rect x="-30" y="-30" width="60" height="62" rx="6" fill={F.kupfer} />
        </Folge>
      ) : (
        <Folge ab={3.2}>
          <rect x="-120" y="-30" width="240" height="18" fill={F.kupfer} />
        </Folge>
      )}
      <rect x="-120" y="-30" width="240" height="62" rx="4" {...KONTUR} strokeWidth="3" />
    </g>
  );
}

/** Morbus Crohn links, Colitis ulcerosa rechts: wo und wie tief die Entzündung sitzt. */
export default function CedUnterschied() {
  return (
    <Zeichnung titel="Zwei Därme im Vergleich. Links Morbus Crohn: entzündete Abschnitte mit gesunden Stücken dazwischen, im Dünndarm und im Dickdarm, am häufigsten am Ende des Dünndarms; im Wandschnitt geht die Entzündung durch alle Schichten. Rechts Colitis ulcerosa: die Entzündung beginnt am Enddarm und steigt ohne Lücke im Dickdarm nach oben; im Wandschnitt ist nur die Schleimhaut entzündet">
      {/* Crohn */}
      <Etikett x={190} y={70} anker="middle">
        Morbus Crohn
      </Etikett>
      <Unterzeile x={190} y={106} anker="middle">
        in Abschnitten
      </Unterzeile>
      <g transform="translate(190 316)">
        <Darm />
        <g fill="none" stroke={F.kupfer} strokeLinecap="round">
          <Folge ab={0.6}>
            <path d="M-34 70 L-100 70" strokeWidth="13" />
          </Folge>
          <Folge ab={1.1}>
            <path d="M28 -22 C58 -18 58 4 28 8" strokeWidth="13" />
          </Folge>
          <Folge ab={1.6}>
            <path d="M-100 30 L-100 -30" strokeWidth="24" />
          </Folge>
          <Folge ab={2.1}>
            <path d="M100 -70 L100 -20" strokeWidth="24" />
          </Folge>
        </g>
      </g>

      {/* Colitis */}
      <Etikett x={530} y={70} anker="middle">
        Colitis ulcerosa
      </Etikett>
      <Unterzeile x={530} y={106} anker="middle">
        vom Enddarm aufwärts
      </Unterzeile>
      <g transform="translate(530 316)">
        <Darm />
        <Wachsen d={COLITIS} farbe={F.kupfer} breite={24} dauer={2.6} ab={0.6} />
      </g>

      {/* Wandschnitte */}
      <g transform="translate(190 590)">
        <Wand crohn />
      </g>
      <g transform="translate(530 590)">
        <Wand crohn={false} />
      </g>
      <Unterzeile x={190} y={666} anker="middle">
        alle Schichten
      </Unterzeile>
      <Unterzeile x={530} y={666} anker="middle">
        nur die Schleimhaut
      </Unterzeile>
    </Zeichnung>
  );
}
