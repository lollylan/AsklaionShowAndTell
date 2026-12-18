import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';
import { Gesicht } from './nerven-teile';

// Äste des Gesichtsnervs der gelähmten Seite, vom Austritt unter dem Ohr aus (Gesichtskoordinaten).
const AESTE = [
  'M150 46 Q135 -50 112 -150',
  'M150 46 Q130 -20 106 -62',
  'M150 46 Q120 30 86 22',
  'M150 46 Q120 90 86 110',
  'M150 46 Q140 120 104 172',
];

/** Gesichtslähmung: eine Gesichtshälfte hängt, auch die Stirn; der Gesichtsnerv kommt am Ohr heraus. */
export default function Fazialisparese() {
  return (
    <Zeichnung titel="Gesicht von vorn mit Lähmung der rechten Bildhälfte: Die Stirn ist dort glatt, das Auge steht offen, der Mundwinkel hängt. Der Gesichtsnerv kommt unter dem Ohr heraus und verzweigt sich zu Stirn, Auge und Mund">
      <Unterzeile x={215} y={120} anker="middle">
        gesund
      </Unterzeile>
      <Unterzeile x={345} y={120} anker="middle" farbe={F.kupferHell}>
        gelähmt
      </Unterzeile>

      <g transform="translate(280 390)">
        <Gesicht stirn auge mund>
          <g>
            {AESTE.map((d, i) => (
              <Wachsen key={d} d={d} farbe={F.kupferHell} breite={4} dauer={1.2} ab={0.4 + i * 0.15} />
            ))}
            <circle cx="150" cy="46" r="8" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
          </g>
        </Gesicht>
      </g>

      <Folge ab={1.8}>
        <Zeiger von={[492, 204]} nach={[345, 222]} />
        <Etikett x={500} y={204}>
          Stirn glatt
        </Etikett>
        <Unterzeile x={500} y={234}>
          kein Runzeln
        </Unterzeile>
      </Folge>

      <Folge ab={2.4}>
        <Zeiger von={[492, 318]} nach={[382, 330]} />
        <Etikett x={500} y={318}>
          Auge offen
        </Etikett>
        <Unterzeile x={500} y={348}>
          schließt nicht
        </Unterzeile>
      </Folge>

      <Folge ab={3.0}>
        <Zeiger von={[492, 470]} nach={[350, 500]} />
        <Etikett x={500} y={470}>
          Mund
        </Etikett>
        <Unterzeile x={500} y={500}>
          Winkel hängt
        </Unterzeile>
      </Folge>

      <Folge ab={0.4}>
        <Zeiger von={[492, 600]} nach={[432, 440]} />
        <Etikett x={500} y={630}>
          Gesichtsnerv
        </Etikett>
        <Unterzeile x={500} y={660}>
          tritt am Ohr aus
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
