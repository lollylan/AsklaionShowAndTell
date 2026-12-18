import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hand } from './haut-infekte-teile';

const MUND: [number, number][] = [
  [300, 196],
  [356, 214],
  [418, 200],
  [334, 158],
];
const HAND: [number, number][] = [
  [-22, 10],
  [12, 2],
  [24, 36],
  [-10, 42],
  [-14, -30],
  [8, -40],
];
const FUSS: [number, number][] = [
  [488, 430],
  [532, 420],
  [520, 470],
  [496, 540],
  [526, 566],
  [522, 396],
];

/** Wo die Bläschen sitzen: im Mund, an den Handflächen und an den Fußsohlen, der Reihe nach. */
export default function KinderkrankheitenHandFussMund() {
  return (
    <Zeichnung titel="Hand-Fuß-Mund-Krankheit: Zuerst schmerzhafte Bläschen im Mund, dann rote Flecken und Bläschen an den Handflächen und an den Fußsohlen">
      {/* Mund */}
      <g transform="translate(60 24)">
        <ellipse cx="360" cy="186" rx="150" ry="84" fill={F.kupferHell} stroke={F.linie} strokeWidth="4" />
        <ellipse cx="360" cy="190" rx="118" ry="56" fill={F.tief} />
        <path d="M262 214 Q360 170 458 214 Q420 246 360 246 Q300 246 262 214 Z" fill={F.petrolHell} />
        <Folge ab={0.4}>
          {MUND.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="11" fill={F.creme} stroke={F.kupfer} strokeWidth="4" />
          ))}
        </Folge>
      </g>
      <Etikett x={60} y={90}>
        im Mund
      </Etikett>
      <Unterzeile x={60} y={122}>
        Bläschen, schmerzhaft
      </Unterzeile>
      <Zeiger von={[150, 134]} nach={[350, 218]} />

      {/* Hand */}
      <g transform="translate(200 470) scale(1.7)">
        <Hand />
        <Folge ab={1.4}>
          <g fill={F.kupfer}>
            {HAND.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
            ))}
          </g>
        </Folge>
      </g>
      <Folge ab={1.4}>
        <Etikett x={200} y={650} anker="middle">
          Handflächen
        </Etikett>
      </Folge>

      {/* Fußsohle */}
      <path
        d="M500 604 C452 604 446 560 448 520 C451 470 440 430 450 400 C460 372 500 366 540 370 C578 376 590 402 586 440 C580 490 560 520 562 560 C564 596 540 604 500 604 Z"
        fill={F.creme}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {[
        [468, 340, 17],
        [502, 330, 12],
        [530, 334, 11],
        [555, 344, 10],
        [576, 360, 9],
      ].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={F.creme} stroke={F.linie} strokeWidth="3.5" />
      ))}
      <Folge ab={2.2}>
        <g fill={F.kupfer}>
          {FUSS.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />
          ))}
        </g>
        <Etikett x={520} y={650} anker="middle">
          Fußsohlen
        </Etikett>
      </Folge>
      <Unterzeile x={360} y={696} anker="middle">
        oft auch am Po
      </Unterzeile>
    </Zeichnung>
  );
}
