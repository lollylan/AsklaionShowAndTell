import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Hautfalte } from './haut-ausschlag-teile';

// Vergleich: links die Falte, in der Haut auf Haut liegt, feucht und wund; rechts dieselbe Falte
// mit eingelegtem Stoffstreifen. In Bewegung erscheint die rechte Seite nach der linken.

export default function IntertrigoSelbst() {
  return (
    <Zeichnung titel="Zwei Hautfalten im Schnitt: links liegt Haut auf Haut, die Falte ist feucht und wund; rechts liegt ein Stoffstreifen in der Falte, sie bleibt trocken und nichts reibt">
      <Etikett x={190} y={110} anker="middle">
        Haut auf Haut
      </Etikett>
      <Unterzeile x={190} y={142} anker="middle">
        feucht und wund
      </Unterzeile>
      <g transform="translate(190 210) scale(0.88)">
        <Hautfalte wund />
      </g>

      <Folge ab={1.4}>
        <Etikett x={530} y={110} anker="middle" farbe={F.kupferHell}>
          Mit Stoffstreifen
        </Etikett>
        <Unterzeile x={530} y={142} anker="middle">
          trocken, nichts reibt
        </Unterzeile>
        <g transform="translate(530 210) scale(0.88)">
          <Hautfalte streifen />
        </g>
      </Folge>

      <path d="M60 510 L660 510" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Unterzeile x={360} y={562} anker="middle">
        Baumwolle oder Gaze, täglich wechseln
      </Unterzeile>
      <Unterzeile x={360} y={598} anker="middle">
        vorher gründlich trocknen: tupfen oder kühl föhnen
      </Unterzeile>
      <Unterzeile x={360} y={634} anker="middle">
        luftige Kleidung, oft Luft an die Haut
      </Unterzeile>
    </Zeichnung>
  );
}
