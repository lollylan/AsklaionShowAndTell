import { Etikett, F, Fluss, Unterzeile, Zeichnung } from './bausteine';
import { Hand, Handtuch } from './haut-infekte-teile';
import { Durchgestrichen, Toilette, Topf, Waschmaschine, Wasserhahn } from './infekte-darm-keime-teile';

// Hygiene zu Hause in vier Kacheln: Hände waschen, eigenes Handtuch und eigene Toilette,
// Wäsche bei 60 Grad, nicht für andere kochen.

export default function NorovirusHygiene() {
  return (
    <Zeichnung titel="Hygiene zu Hause bei Norovirus: Hände gründlich mit Wasser und Seife waschen, eigenes Handtuch und möglichst eigene Toilette benutzen, Wäsche bei mindestens 60 Grad waschen und nicht für andere kochen.">
      {/* Hände waschen */}
      <g transform="translate(214 96)">
        <Wasserhahn />
      </g>
      <path d="M214 100 L214 150" stroke={F.petrolHell} strokeWidth="14" strokeLinecap="round" />
      <Fluss d="M214 100 L214 160" farbe={F.linie} breite={5} dauer={0.7} />
      <g transform="translate(206 206)">
        <Hand />
      </g>
      <g fill={F.creme} stroke={F.leise} strokeWidth="2">
        <circle cx="160" cy="176" r="11" />
        <circle cx="246" cy="170" r="8" />
        <circle cx="258" cy="212" r="12" />
        <circle cx="150" cy="226" r="7" />
      </g>
      <Etikett x={190} y={312} anker="middle" farbe={F.kupferHell}>
        Hände waschen
      </Etikett>
      <Unterzeile x={190} y={342} anker="middle">
        Wasser und Seife
      </Unterzeile>

      {/* Eigenes Handtuch, eigene Toilette */}
      <g transform="translate(470 196) scale(0.62)">
        <Handtuch />
      </g>
      <g transform="translate(590 176) scale(0.9)">
        <Toilette />
      </g>
      <Etikett x={530} y={312} anker="middle">
        Nur für Sie
      </Etikett>
      <Unterzeile x={530} y={342} anker="middle">
        Handtuch, Toilette
      </Unterzeile>

      {/* Wäsche */}
      <g transform="translate(190 480) scale(0.9)">
        <Waschmaschine />
      </g>
      <Etikett x={190} y={604} anker="middle">
        Wäsche heiß
      </Etikett>
      <Unterzeile x={190} y={634} anker="middle">
        mindestens 60 Grad
      </Unterzeile>

      {/* Nicht kochen */}
      <g transform="translate(530 486) scale(0.95)">
        <Topf />
      </g>
      <Durchgestrichen x={530} y={476} r={90} />
      <Etikett x={530} y={604} anker="middle">
        Nicht kochen
      </Etikett>
      <Unterzeile x={530} y={634} anker="middle">
        für andere
      </Unterzeile>
    </Zeichnung>
  );
}
