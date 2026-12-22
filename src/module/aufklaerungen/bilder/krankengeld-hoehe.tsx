import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

const BODEN = 540;

/** Drei Säulen: Brutto, Netto, Krankengeld. Zwei gestrichelte Linien zeigen 70 % vom Brutto und 90 % vom Netto. */
export default function KrankengeldHoehe() {
  return (
    <Zeichnung titel="Drei Säulen im Vergleich: Bruttolohn, Nettolohn und Krankengeld. Das Krankengeld beträgt 70 Prozent vom Brutto, höchstens aber 90 Prozent vom Netto, und davon gehen noch Beiträge ab">
      <Etikett x={70} y={70}>
        Weniger als der Lohn
      </Etikett>
      <Unterzeile x={70} y={102}>
        ein Beispiel
      </Unterzeile>

      <line x1={50} y1={BODEN} x2={670} y2={BODEN} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      {/* Brutto */}
      <rect x={70} y={140} width={140} height={400} rx="8" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <Etikett x={140} y={578} anker="middle">
        Brutto
      </Etikett>

      {/* Netto */}
      <Folge ab={0.8}>
        <rect x={290} y={280} width={140} height={260} rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <Etikett x={360} y={578} anker="middle">
          Netto
        </Etikett>
      </Folge>

      {/* 70 % vom Brutto */}
      <Folge ab={1.8}>
        <line x1={210} y1={260} x2={650} y2={260} stroke={F.leise} strokeWidth="3" strokeDasharray="10 9" />
        <Unterzeile x={650} y={246} anker="end">
          70 %
        </Unterzeile>
      </Folge>

      {/* Krankengeld: gedeckelt bei 90 % vom Netto, oben der Anteil für Beiträge */}
      <Folge ab={2.8}>
        <line x1={430} y1={306} x2={510} y2={306} stroke={F.kupferHell} strokeWidth="3" strokeDasharray="10 9" />
        <Unterzeile x={470} y={294} anker="middle" farbe={F.kupferHell}>
          90 %
        </Unterzeile>
        <rect x={510} y={306} width={140} height={234} rx="8" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <rect
          x={510}
          y={306}
          width={140}
          height={34}
          rx="8"
          fill={F.tief}
          stroke={F.linie}
          strokeWidth="4"
          strokeDasharray="8 7"
        />
        <Etikett x={580} y={578} anker="middle" farbe={F.kupferHell}>
          Krankengeld
        </Etikett>
      </Folge>

      <Etikett x={70} y={640}>
        70 % vom Brutto, höchstens 90 % vom Netto
      </Etikett>
      <Unterzeile x={70} y={674}>
        davon gehen noch Beiträge ab
      </Unterzeile>
    </Zeichnung>
  );
}
