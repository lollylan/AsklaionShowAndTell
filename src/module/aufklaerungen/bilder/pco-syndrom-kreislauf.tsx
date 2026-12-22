import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Der Kreislauf beim PCO-Syndrom: Insulin wirkt schlechter, der Körper bildet mehr davon, das
// treibt die männlichen Hormone, die wiederum Bauchfett fördern. Ausweg in der Mitte.

function Station({ x, y, ab, titel, text, warm = false }: { x: number; y: number; ab: number; titel: string; text: string; warm?: boolean }) {
  return (
    <Folge ab={ab}>
      <rect x={x - 118} y={y - 40} width="236" height="80" rx="18" fill={F.petrolDunkel} stroke={warm ? F.kupfer : F.leise} strokeWidth={warm ? 4 : 2} />
      <Etikett x={x} y={y - 4} anker="middle" farbe={warm ? F.kupferHell : F.linie}>
        {titel}
      </Etikett>
      <Unterzeile x={x} y={y + 26} anker="middle">
        {text}
      </Unterzeile>
    </Folge>
  );
}

export default function PcoSyndromKreislauf() {
  return (
    <Zeichnung titel="Kreislauf beim PCO-Syndrom: Das Insulin wirkt schlechter, der Körper schüttet mehr Insulin aus, das lässt die Eierstöcke mehr männliche Hormone bilden, diese fördern Bauchfett, und Bauchfett verschlechtert wieder die Insulinwirkung. Folgen sind seltener Eisprung, Haare und Akne. Der Ausweg: Bewegung und Abnehmen">
      <Station x={360} y={90} ab={0.4} titel="Insulin" text="wirkt schlechter" />
      <Pfeil d="M486 96 Q560 110 562 204" farbe={F.leise} breite={4} />
      <Station x={540} y={260} ab={1.2} titel="Mehr Insulin" text="im Blut" />
      <Pfeil d="M562 310 Q560 410 486 426" farbe={F.leise} breite={4} />
      <Station x={360} y={430} ab={2.0} titel="Androgene" text="männliche Hormone" warm />
      <Pfeil d="M234 426 Q160 410 158 316" farbe={F.leise} breite={4} />
      <Station x={180} y={260} ab={2.8} titel="Bauchfett" text="nimmt zu" />
      <Pfeil d="M158 204 Q160 110 234 96" farbe={F.leise} breite={4} />

      <Folge ab={3.6}>
        <Pfeil d="M360 478 L360 540" farbe={F.kupferHell} breite={5} />
        <Unterzeile x={360} y={580} anker="middle" farbe={F.kupferHell}>
          seltener Eisprung, Haare, Akne
        </Unterzeile>
      </Folge>

      <Folge ab={4.6}>
        <rect x="60" y="616" width="600" height="64" rx="18" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <Etikett x={360} y={658} anker="middle">
          Ausweg: Bewegung, Abnehmen
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
