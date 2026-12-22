import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hautfalte } from './haut-ausschlag-teile';

// Schnitt durch eine Hautfalte: Haut reibt auf Haut, der Schweiß bleibt im Spalt, es ist warm.
// Die Haut weicht auf, Hefepilze vermehren sich. In Bewegung kommen die drei Auslöser
// nacheinander, zuletzt die Pilze.

const PILZE: [number, number, number][] = [
  [-34, 60, 20],
  [-38, 110, -15],
  [-34, 160, 30],
  [36, 84, -25],
  [38, 136, 15],
  [32, 184, -10],
];

export default function IntertrigoUrsachen() {
  return (
    <Zeichnung titel="Schnitt durch eine Hautfalte: Haut reibt auf Haut, Schweiß sammelt sich im Spalt und kann nicht verdunsten, es ist warm. Die Haut weicht auf und wird wund, Hefepilze vermehren sich">
      <g transform="translate(360 210)">
        <Hautfalte wund />
        {/* Reibung: gegenläufige Pfeile an den Innenseiten */}
        <Folge ab={0.5}>
          <Pfeil d="M-62 150 L-62 70" farbe={F.linie} breite={5} />
          <Pfeil d="M62 70 L62 150" farbe={F.linie} breite={5} />
        </Folge>
        {/* Wärme */}
        <Folge ab={2.1}>
          {[-112, 112].map((x) => (
            <path key={x} d={`M${x} 110 q-12 -16 0 -32 q12 -16 0 -32`} fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
          ))}
        </Folge>
        {/* Hefepilze */}
        <Folge ab={3.2} von={0}>
          {PILZE.map(([x, y, w]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="9" ry="6" transform={`rotate(${w} ${x} ${y})`} fill={F.kupferHell} stroke={F.linie} strokeWidth="2" />
          ))}
        </Folge>
      </g>

      <Etikett x={60} y={90}>
        Reibung
      </Etikett>
      <Unterzeile x={60} y={120}>
        Haut auf Haut
      </Unterzeile>
      <Zeiger von={[150, 132]} nach={[292, 300]} />

      <Etikett x={360} y={90} anker="middle">
        Nässe
      </Etikett>
      <Unterzeile x={360} y={120} anker="middle">
        Schweiß bleibt im Spalt
      </Unterzeile>
      <Zeiger von={[360, 132]} nach={[358, 268]} />

      <Etikett x={660} y={90} anker="end">
        Körperwärme
      </Etikett>
      <Unterzeile x={660} y={120} anker="end">
        kaum Luft
      </Unterzeile>
      <Zeiger von={[600, 132]} nach={[476, 262]} />

      <Etikett x={360} y={570} anker="middle" farbe={F.kupferHell}>
        Die Haut weicht auf und wird wund
      </Etikett>
      <Unterzeile x={360} y={604} anker="middle">
        Hefepilze vermehren sich
      </Unterzeile>
      <Zeiger von={[326, 536]} nach={[326, 396]} />
    </Zeichnung>
  );
}
