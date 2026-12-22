import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Brustkorb } from './pneumothorax';

/** Lungenrundherd: ein kleiner runder Fleck in der Lunge, daneben vergrößert in der Lupe. */
export default function Lungenrundherd() {
  return (
    <Zeichnung titel="Brustkorb von vorn mit beiden Lungen; in einer Lunge sitzt ein kleiner runder Fleck. Eine Lupe daneben zeigt ihn vergrößert: ein rundlicher Herd im Lungengewebe, höchstens drei Zentimeter groß">
      <g transform="translate(-76 -30) scale(0.86)">
        <Brustkorb>
          <circle cx="462" cy="318" r="11" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        </Brustkorb>
      </g>

      {/* Lupe */}
      <Folge ab={0.8} von={0}>
        <path d="M328 236 L548 190 M328 252 L536 372" stroke={F.leise} strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="600" cy="286" r="96" fill={F.petrolHell} stroke={F.linie} strokeWidth="5" />
        {/* feine Gefäße im Lungengewebe */}
        <path
          d="M520 250 C548 262 560 280 566 304 M690 262 C664 262 648 270 638 282 M560 366 C572 348 584 338 596 334 M636 356 C630 344 628 334 630 324"
          {...KONTUR}
          stroke={F.petrol}
          strokeWidth="5"
        />
        <circle cx="600" cy="290" r="32" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        {/* Maß */}
        <path d="M568 344 L632 344 M568 336 L568 352 M632 336 L632 352" {...KONTUR} strokeWidth="3" />
      </Folge>
      <Etikett x={600} y={166} anker="middle" farbe={F.kupferHell}>
        Rundherd
      </Etikett>
      <Unterzeile x={600} y={416} anker="middle">
        höchstens 3 cm
      </Unterzeile>

      <Folge ab={1.8}>
        <Etikett x={40} y={552}>
          Meist ein Zufallsbefund
        </Etikett>
        <Unterzeile x={40} y={584}>
          im CT entdeckt, macht keine Beschwerden
        </Unterzeile>
      </Folge>
      <Folge ab={2.8}>
        <Etikett x={40} y={648}>
          Die allermeisten sind harmlos
        </Etikett>
        <Unterzeile x={40} y={680}>
          Narbe, Lymphknoten, gutartiger Knoten
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
