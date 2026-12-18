import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hand, Handtuch, Hautschnitt, Kette } from './haut-infekte-teile';

/** Bakterien dringen durch kleine Risse ein und werden über Hände, Handtücher und Spielzeug weitergegeben. */
export default function ImpetigoUrsachen() {
  return (
    <Zeichnung titel="Oben ein Schnitt durch die Haut mit einem kleinen Kratzer; Bakterien dringen dort ein. Unten drei Wege, wie sie weitergegeben werden: über die Hände, über gemeinsame Handtücher und über Spielzeug, mit Pfeilen im Kreis verbunden">
      <Hautschnitt x={40} y={150} b={640} h={180} />
      <path d="M330 148 L342 164 L332 176" fill="none" stroke={F.tief} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <Kette x={260} y={112} n={4} farbe={F.kupfer} />
      <Folge ab={0.8}>
        <Kette x={330} y={196} n={3} farbe={F.kupfer} />
        <Kette x={380} y={226} n={2} farbe={F.kupfer} />
      </Folge>
      <Etikett x={40} y={80}>
        kleiner Riss, Kratzer
      </Etikett>
      <Unterzeile x={680} y={80} anker="end">
        Bakterien dringen ein
      </Unterzeile>
      <Zeiger von={[500, 90]} nach={[344, 160]} />

      <Folge ab={1.6}>
        <g transform="translate(130 500)">
          <Hand />
        </g>
        <Unterzeile x={130} y={620} anker="middle">
          Hände
        </Unterzeile>
      </Folge>
      <Folge ab={2.2}>
        <Pfeil d="M210 500 L270 500" farbe={F.kupfer} />
        <g transform="translate(360 500) scale(0.85)">
          <Handtuch />
        </g>
        <Unterzeile x={360} y={620} anker="middle">
          Handtücher
        </Unterzeile>
      </Folge>
      <Folge ab={2.8}>
        <Pfeil d="M450 500 L510 500" farbe={F.kupfer} />
        <g transform="translate(590 500)">
          <rect x="-50" y="-30" width="60" height="60" rx="8" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <rect x="0" y="-6" width="52" height="52" rx="8" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
          <circle cx="-20" cy="-60" r="26" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        </g>
        <Unterzeile x={590} y={620} anker="middle">
          Spielzeug
        </Unterzeile>
        <Pfeil d="M590 650 Q360 720 130 650" farbe={F.kupfer} />
      </Folge>
    </Zeichnung>
  );
}
