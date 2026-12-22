import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { LEBER, LEBER_KNOTIG } from './after-leber-teile';

/** Inseln aus Lebergewebe zwischen den Narben [x, y, r]. */
const KNOTEN: [number, number, number][] = [
  [-88, -40, 21],
  [-44, -48, 21],
  [2, -46, 21],
  [48, -40, 19],
  [88, -30, 17],
  [-90, 8, 19],
  [-48, 0, 21],
  [-4, 0, 19],
  [38, 2, 17],
  [-70, 42, 17],
  [-28, 36, 17],
];

/** Gesunde Leber und Leberzirrhose nebeneinander: vernarbt, knotig, geschrumpft. */
export default function Leberzirrhose() {
  return (
    <Zeichnung titel="Links eine gesunde, glatte Leber. Rechts eine Leberzirrhose: Die Leber ist kleiner, höckerig und von Narben durchzogen, dazwischen liegen nur noch Inseln aus Lebergewebe. Der Umbau dauert viele Jahre">
      <defs>
        <clipPath id="leberzirrhose-form">
          <path d={LEBER_KNOTIG} />
        </clipPath>
      </defs>

      <g transform="translate(184 310)">
        <path d={LEBER} fill={F.petrol} />
        <path d={LEBER} {...KONTUR} />
      </g>

      <Folge ab={1.4}>
        <g transform="translate(540 314)">
          <path d={LEBER_KNOTIG} fill={F.kupfer} />
          <g clipPath="url(#leberzirrhose-form)" fill={F.petrol} stroke={F.kupferHell} strokeWidth="2">
            {KNOTEN.map(([x, y, r]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
            ))}
          </g>
          <path d={LEBER_KNOTIG} {...KONTUR} />
        </g>
      </Folge>

      <Etikett x={184} y={120} anker="middle">
        Gesunde Leber
      </Etikett>
      <Unterzeile x={184} y={152} anker="middle">
        weich und glatt
      </Unterzeile>
      <Etikett x={540} y={120} anker="middle" farbe={F.kupferHell}>
        Leberzirrhose
      </Etikett>
      <Unterzeile x={540} y={152} anker="middle">
        vernarbt, knotig, kleiner
      </Unterzeile>

      <Pfeil d="M200 460 C250 540 470 540 520 440" farbe={F.kupferHell} breite={7} />
      <Fluss d="M200 460 C250 540 470 540 520 440" farbe={F.creme} breite={6} dauer={1.8} />
      <Etikett x={360} y={600} anker="middle">
        über viele Jahre
      </Etikett>
      <Unterzeile x={360} y={634} anker="middle">
        Narben ersetzen gesundes Gewebe
      </Unterzeile>
    </Zeichnung>
  );
}
