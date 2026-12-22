import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Sonnenschutz: oben die Skala des UV-Index (ab 3 Schutz, ab 8 mittags drinnen bleiben),
// darunter die drei Maßnahmen in der Reihenfolge ihrer Wichtigkeit: Schatten, Kleidung, Creme.
// In Bewegung erscheinen die drei Maßnahmen nacheinander.

const LINKS = 60;
const BREIT = 600 / 11;

function farbeVon(stufe: number) {
  if (stufe <= 2) return F.petrolHell;
  if (stufe <= 7) return F.kupferHell;
  return F.kupfer;
}

export default function SonnenbrandSchutz() {
  return (
    <Zeichnung spiegelbar titel="Sonnenschutz: Bei einem UV-Index von 1 bis 2 ist kein Schutz nötig, ab 3 braucht die Haut Schutz, ab 8 mittags drinnen bleiben. Am wichtigsten sind Schatten und Kleidung mit Hut und Brille, dazu Sonnencreme mit mindestens Lichtschutzfaktor 30, alle zwei Stunden erneuert.">
      <Etikett x={360} y={70} anker="middle">
        UV-Index
      </Etikett>
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={LINKS + i * BREIT + 2} y="100" width={BREIT - 4} height="56" rx="8" fill={farbeVon(i + 1)} />
      ))}
      <path d={`M${LINKS + 2 * BREIT} 90 L${LINKS + 2 * BREIT} 166 M${LINKS + 7 * BREIT} 90 L${LINKS + 7 * BREIT} 166`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />

      <Etikett x={LINKS + BREIT} y={204} anker="middle">
        1–2
      </Etikett>
      <Unterzeile x={LINKS + BREIT} y={234} anker="middle">
        kein Schutz
      </Unterzeile>
      <Etikett x={LINKS + 4.5 * BREIT} y={204} anker="middle">
        3–7
      </Etikett>
      <Unterzeile x={LINKS + 4.5 * BREIT} y={234} anker="middle">
        Schutz nötig
      </Unterzeile>
      <Etikett x={LINKS + 9 * BREIT} y={204} anker="middle">
        ab 8
      </Etikett>
      <Unterzeile x={LINKS + 9 * BREIT} y={234} anker="middle">
        mittags drinnen
      </Unterzeile>

      {/* Schatten */}
      <Folge ab={0.6}>
        <path d="M62 400 A68 68 0 0 1 198 400 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M130 400 L130 478" {...KONTUR} />
        <path d="M84 478 L176 478" {...KONTUR} stroke={F.leise} />
      </Folge>
      {/* Hut und Brille */}
      <Folge ab={1.6}>
        <path d="M318 396 C318 326 402 326 402 396 Z" {...KONTUR} fill={F.petrolHell} />
        <ellipse cx="360" cy="398" rx="84" ry="14" {...KONTUR} fill={F.petrol} />
        <circle cx="336" cy="456" r="19" {...KONTUR} fill={F.tief} />
        <circle cx="384" cy="456" r="19" {...KONTUR} fill={F.tief} />
        <path d="M355 452 L365 452" {...KONTUR} />
      </Folge>
      {/* Sonnencreme */}
      <Folge ab={2.6}>
        <rect x="560" y="340" width="60" height="112" rx="12" {...KONTUR} fill={F.petrolHell} />
        <rect x="574" y="452" width="32" height="26" rx="5" {...KONTUR} fill={F.petrol} />
        <circle cx="590" cy="392" r="15" fill={F.kupferHell} />
      </Folge>

      <Etikett x={130} y={530} anker="middle">
        Schatten
      </Etikett>
      <Unterzeile x={130} y={560} anker="middle">
        vor allem mittags
      </Unterzeile>
      <Etikett x={360} y={530} anker="middle">
        Kleidung
      </Etikett>
      <Unterzeile x={360} y={560} anker="middle">
        Hut und Brille
      </Unterzeile>
      <Etikett x={590} y={530} anker="middle">
        Sonnencreme
      </Etikett>
      <Unterzeile x={590} y={560} anker="middle">
        mindestens 30
      </Unterzeile>
      <Unterzeile x={590} y={588} anker="middle">
        alle 2 Stunden neu
      </Unterzeile>

      <Etikett x={360} y={672} anker="middle" farbe={F.kupferHell}>
        Creme ist nur die Ergänzung
      </Etikett>
    </Zeichnung>
  );
}
