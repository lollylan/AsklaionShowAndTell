import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Haken, Kreuz } from './kinder-mann-frau-teile';

/** Kita und Schule: bei Masern und Windpocken verboten, bei Ringelröteln und Hand-Fuß-Mund meist erlaubt; Schwangere melden sich. */
export default function KinderkrankheitenKita() {
  return (
    <Zeichnung titel="Kita und Schule: Bei Masern und Windpocken ist der Besuch verboten, die Krankheit wird gemeldet. Bei Ringelröteln und Hand-Fuß-Mund-Krankheit darf das Kind hin, wenn es fieberfrei und fit ist. Schwangere mit Kontakt melden sich bitte gleich">
      <Folge ab={0.3}>
        <rect x="40" y="50" width="640" height="210" rx="26" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <g transform="translate(130 155)">
          <Kreuz r={46} />
        </g>
        <Etikett x={210} y={130} farbe={F.kupferHell}>
          Masern, Windpocken
        </Etikett>
        <Unterzeile x={210} y={170} farbe={F.linie}>
          Kita und Schule verboten
        </Unterzeile>
        <Unterzeile x={210} y={204}>
          wird dem Gesundheitsamt gemeldet
        </Unterzeile>
      </Folge>

      <Folge ab={1.2}>
        <rect x="40" y="300" width="640" height="210" rx="26" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <g transform="translate(130 405)">
          <Haken r={46} />
        </g>
        <Etikett x={210} y={380}>
          Ringelröteln
        </Etikett>
        <Etikett x={210} y={414}>
          Hand-Fuß-Mund
        </Etikett>
        <Unterzeile x={210} y={456} farbe={F.linie}>
          darf hin, wenn fieberfrei und fit
        </Unterzeile>
      </Folge>

      <Folge ab={2.1}>
        <rect x="40" y="560" width="640" height="120" rx="26" fill="none" stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={360} y={612} anker="middle" farbe={F.kupferHell}>
          Schwanger und Kontakt?
        </Etikett>
        <Unterzeile x={360} y={650} anker="middle" farbe={F.linie}>
          bitte gleich melden
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
