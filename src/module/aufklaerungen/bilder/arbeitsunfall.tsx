import { Etikett, F, Fluss, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const DIREKT = 'M206 462 Q360 548 514 462';
const ZUR_KITA = 'M150 330 Q176 232 282 204';
const ZUR_ARBEIT = 'M438 204 Q560 232 590 336';

/** Zuhause, Kita und Betrieb mit dem direkten Weg und dem Umweg über die Kita. */
export default function Arbeitsunfall() {
  return (
    <Zeichnung titel="Ein Haus, eine Kita und ein Betrieb: Versichert sind die Arbeit selbst, der direkte Weg zwischen Zuhause und Arbeit und der Umweg, um ein Kind in die Kita zu bringen. Auch das Homeoffice ist versichert">
      {/* Kita */}
      <path d="M278 160 L360 104 L442 160 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <rect x={292} y={160} width={136} height={84} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <rect x={344} y={196} width={32} height={48} rx="4" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
      <Etikett x={360} y={78} anker="middle">
        Kita
      </Etikett>
      <Unterzeile x={360} y={288} anker="middle" farbe={F.kupferHell}>
        Umweg zur Kita
      </Unterzeile>

      {/* Zuhause */}
      <path d="M56 406 L130 344 L204 406 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <rect x={70} y={406} width={120} height={90} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <rect x={114} y={442} width={32} height={54} rx="4" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <Etikett x={130} y={540} anker="middle">
        Zuhause
      </Etikett>
      <Unterzeile x={130} y={572} anker="middle">
        auch Homeoffice
      </Unterzeile>

      {/* Betrieb */}
      <rect x={628} y={336} width={22} height={70} fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <path
        d="M520 496 L520 366 L562 406 L562 366 L604 406 L604 366 L660 406 L660 496 Z"
        fill={F.petrol}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x={546} y={440} width={30} height={26} fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      <rect x={604} y={440} width={30} height={26} fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      <Etikett x={590} y={540} anker="middle">
        Arbeit
      </Etikett>

      {/* Wege */}
      <Pfeil d={DIREKT} />
      <Fluss d={DIREKT} />
      <Unterzeile x={360} y={556} anker="middle">
        direkter Weg
      </Unterzeile>
      <Pfeil d={ZUR_KITA} farbe={F.kupferHell} />
      <Fluss d={ZUR_KITA} farbe={F.kupferHell} />
      <Pfeil d={ZUR_ARBEIT} farbe={F.kupferHell} />
      <Fluss d={ZUR_ARBEIT} farbe={F.kupferHell} ab={0.7} />

      <Etikett x={360} y={652} anker="middle" farbe={F.kupferHell}>
        Versichert: Arbeit und Wege
      </Etikett>
    </Zeichnung>
  );
}
