import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Praxis, Station, WEG_TX, WegPfeil } from './seele-weitere-teile';

const ZEILEN = [140, 360, 580];

/** Weg der Behandlung: Hausarztpraxis, Psychotherapie, bei starkem Untergewicht die Klinik. */
export default function EssstoerungenWeg() {
  return (
    <Zeichnung titel="Weg in drei Stationen von oben nach unten: zuerst die Hausarztpraxis mit Gewicht, Blutwerten und EKG; dann die Psychotherapie, die wichtigste Behandlung; zuletzt, hervorgehoben, die Klinik bei starkem Untergewicht oder gefährlichen Blutwerten">
      <Folge ab={0.6}>
        <Station y={ZEILEN[0]}>
          <Praxis />
        </Station>
        <Etikett x={WEG_TX} y={ZEILEN[0] - 8}>
          Hausarztpraxis
        </Etikett>
        <Unterzeile x={WEG_TX} y={ZEILEN[0] + 26}>
          Gewicht, Blutwerte, EKG
        </Unterzeile>
      </Folge>

      <Folge ab={1.3}>
        <WegPfeil von={ZEILEN[0]} bis={ZEILEN[1]} />
      </Folge>

      {/* Psychotherapie: zwei Sprechblasen */}
      <Folge ab={1.8}>
        <Station y={ZEILEN[1]}>
          <path d="M-42 -32 L2 -32 Q8 -32 8 -26 L8 -4 Q8 2 2 2 L-24 2 L-34 12 L-32 2 L-42 2 Q-48 2 -48 -4 L-48 -26 Q-48 -32 -42 -32 Z" {...KONTUR} strokeWidth="3" fill={F.petrol} />
          <path d="M-2 0 L40 0 Q46 0 46 6 L46 26 Q46 32 40 32 L34 32 L36 42 L24 32 L-2 32 Q-8 32 -8 26 L-8 6 Q-8 0 -2 0 Z" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
        </Station>
        <Etikett x={WEG_TX} y={ZEILEN[1] - 8}>
          Psychotherapie
        </Etikett>
        <Unterzeile x={WEG_TX} y={ZEILEN[1] + 26}>
          die wichtigste Behandlung
        </Unterzeile>
      </Folge>

      <Folge ab={2.5}>
        <WegPfeil von={ZEILEN[1]} bis={ZEILEN[2]} />
      </Folge>

      {/* Klinik: Gebäude mit Kreuz */}
      <Folge ab={3.0}>
        <Station y={ZEILEN[2]} wichtig>
          <rect x="-34" y="-30" width="68" height="62" {...KONTUR} strokeWidth="3" fill={F.petrol} />
          <path d="M0 -20 L0 6 M-13 -7 L13 -7" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" />
          <rect x="-8" y="14" width="16" height="18" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="2" />
        </Station>
        <Etikett x={WEG_TX} y={ZEILEN[2] - 8} farbe={F.kupferHell}>
          Klinik
        </Etikett>
        <Unterzeile x={WEG_TX} y={ZEILEN[2] + 26}>
          bei starkem Untergewicht
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
