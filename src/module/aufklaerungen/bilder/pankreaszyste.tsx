import { Etikett, F, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const BAUCHSPEICHELDRUESE =
  'M150 430 C150 372 210 362 262 380 C340 404 440 352 560 322 C604 312 618 344 592 360 ' +
  'C470 414 360 452 270 464 C200 472 150 470 150 430 Z';

/** Magen (durchscheinend) über der Bauchspeicheldrüse, darin eine kleine Zyste. */
export default function Pankreaszyste() {
  return (
    <Zeichnung titel="Oberbauch von vorn: Hinter dem durchscheinend gezeichneten Magen liegt quer die Bauchspeicheldrüse, links umrahmt vom Zwölffingerdarm. Im Körper der Bauchspeicheldrüse liegt eine kleine runde Zyste">
      {/* Zwölffingerdarm als C um den Kopf */}
      <path d="M250 300 C110 300 90 530 240 526" fill="none" stroke={F.linie} strokeWidth="40" strokeLinecap="round" />
      <path d="M250 300 C110 300 90 530 240 526" fill="none" stroke={F.petrolDunkel} strokeWidth="32" strokeLinecap="round" />

      <path d={BAUCHSPEICHELDRUESE} {...KONTUR} fill={F.petrolHell} />
      <g className="pankreaszyste-zyste-form">
        <circle cx="420" cy="398" r="30" fill={F.leise} stroke={F.linie} strokeWidth="3" />
      </g>

      {/* Magen davor, durchscheinend */}
      <path
        transform="translate(-30 140)"
        d="M330 110 C320 190 350 250 430 262 C520 276 610 230 628 160 C644 98 580 70 536 116 C502 152 452 160 412 128 C386 106 372 84 330 110 Z"
        fill={F.petrol}
        opacity="0.45"
        stroke={F.leise}
        strokeWidth="3"
        strokeDasharray="10 8"
      />

      <Etikett x={560} y={210}>
        Magen
      </Etikett>
      <Zeiger von={[200, 620]} nach={[250, 450]} />
      <Etikett x={40} y={656}>
        Bauchspeicheldrüse
      </Etikett>
      <Zeiger von={[540, 540]} nach={[440, 420]} />
      <Etikett x={480} y={576}>
        Zyste
      </Etikett>
      <Unterzeile x={480} y={610}>
        oft ein Zufallsbefund
      </Unterzeile>
      <Unterzeile x={40} y={270}>
        Zwölffingerdarm
      </Unterzeile>
    </Zeichnung>
  );
}
