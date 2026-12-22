import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const SCHUEBE =
  'M92 282 L150 282 C165 282 170 196 186 196 C202 196 206 278 226 278 L300 278 C315 278 320 172 336 172 C352 172 356 268 378 268 L468 268 C482 268 488 186 504 186 C520 186 524 256 546 256 L640 256';
const SCHLEICHEND = 'M92 586 C250 578 450 512 640 446';

function Achsen({ y }: { y: number }) {
  return (
    <g>
      <Pfeil d={`M90 ${y} L90 ${y - 190}`} farbe={F.leise} breite={3} />
      <Pfeil d={`M90 ${y} L664 ${y}`} farbe={F.leise} breite={3} />
      <Unterzeile x={664} y={y + 34} anker="end">
        Jahre
      </Unterzeile>
    </g>
  );
}

/** Zwei Verläufe der MS über die Jahre: in Schüben (häufig) und von Anfang an schleichend (selten). */
export default function MultipleSkleroseVerlauf() {
  return (
    <Zeichnung titel="Zwei Kurven der Beschwerden über die Jahre. Oben der häufige Verlauf in Schüben: Die Beschwerden steigen plötzlich an und gehen wieder zurück, oft bleibt ein kleiner Rest. Unten der seltenere schleichende Verlauf: Die Beschwerden nehmen langsam und stetig zu, bei etwa 10 bis 15 von 100 Betroffenen">
      <Etikett x={40} y={62}>
        In Schüben
      </Etikett>
      <Unterzeile x={680} y={62} anker="end">
        am häufigsten
      </Unterzeile>
      <Achsen y={300} />
      <Unterzeile x={110} y={130}>
        Beschwerden
      </Unterzeile>
      <Wachsen d={SCHUEBE} farbe={F.kupferHell} breite={6} dauer={3.2} ab={0.5} />
      <Folge ab={1.6}>
        <Unterzeile x={336} y={154} anker="middle" farbe={F.kupferHell}>
          Schub
        </Unterzeile>
      </Folge>

      <Folge ab={3.6}>
        <Etikett x={40} y={396} farbe={F.kupferHell}>
          Schleichend
        </Etikett>
        <Unterzeile x={680} y={396} anker="end">
          10 bis 15 von 100
        </Unterzeile>
        <Achsen y={604} />
      </Folge>
      <Wachsen d={SCHLEICHEND} farbe={F.kupferHell} breite={6} dauer={2.4} ab={4} />
    </Zeichnung>
  );
}
