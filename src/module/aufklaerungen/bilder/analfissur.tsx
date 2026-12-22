import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Analschnitt, GRENZE_Y } from './haemorrhoiden';

/** Längsschnitt durch den After: ein Riss unterhalb der Grenzlinie, der Schließmuskel verkrampft. */
export default function Analfissur() {
  return (
    <Zeichnung titel="Längsschnitt durch Enddarm und After: Unterhalb der Grenzlinie, wo die Haut sehr schmerzempfindlich ist, sitzt ein kleiner Riss. Der Schließmuskel daneben verkrampft durch den Schmerz">
      <Analschnitt>
        {/* der Riss in der Haut des Analkanals */}
        <Folge ab={0.8}>
          <path
            d="M402 478 L438 499 L402 520 Z"
            fill={F.kupfer}
            stroke={F.kupferHell}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </Folge>
        {/* der Schließmuskel zieht sich zusammen */}
        <Folge ab={2.0}>
          <Pfeil d="M186 440 L236 440" farbe={F.kupferHell} breite={5} />
          <Pfeil d="M534 440 L484 440" farbe={F.kupferHell} breite={5} />
        </Folge>
      </Analschnitt>

      <Etikett x={30} y={56}>
        Enddarm
      </Etikett>
      <Zeiger von={[160, 48]} nach={[270, 110]} />

      <Etikett x={700} y={56} anker="end">
        Grenzlinie
      </Etikett>
      <Unterzeile x={700} y={86} anker="end">
        darunter sehr
      </Unterzeile>
      <Unterzeile x={700} y={112} anker="end">
        schmerzempfindlich
      </Unterzeile>
      <Zeiger von={[610, 124]} nach={[352, GRENZE_Y]} />

      <Etikett x={30} y={640}>
        Schließmuskel
      </Etikett>
      <Unterzeile x={30} y={670}>
        verkrampft
      </Unterzeile>
      <Zeiger von={[120, 612]} nach={[268, 500]} />

      <Etikett x={700} y={640} anker="end" farbe={F.kupferHell}>
        Riss in der Haut
      </Etikett>
      <Unterzeile x={700} y={670} anker="end">
        Analfissur
      </Unterzeile>
      <Zeiger von={[580, 612]} nach={[426, 501]} />
    </Zeichnung>
  );
}
