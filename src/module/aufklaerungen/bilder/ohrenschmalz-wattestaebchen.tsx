import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Hoergeraet, Ohrschnitt, TROMMELFELL_X, Wattestaebchen } from './ohrenschmalz-teile';

const C = 240;

/** Das Wattestäbchen schiebt das Ohrenschmalz tiefer; Hörgeräte und Ohrstöpsel verschließen den Gehörgang. */
export default function OhrenschmalzWattestaebchen() {
  return (
    <Zeichnung titel="Schnitt durch das Ohr: Ein Wattestäbchen steckt im Gehörgang und hat das Ohrenschmalz bis vor das Trommelfell geschoben. Es kann Haut und Trommelfell verletzen. Unten: Hörgeräte und Ohrstöpsel verschließen den Gehörgang">
      <Etikett x={40} y={62} farbe={F.kupferHell}>
        Wattestäbchen
      </Etikett>
      <Unterzeile x={40} y={96}>
        schiebt das Ohrenschmalz tiefer
      </Unterzeile>

      <Ohrschnitt c={C} />
      <g className="ohrenschmalz-wattestaebchen-schmalz">
        <path
          d={`M${TROMMELFELL_X - 6} ${C - 30} L452 ${C - 30} C440 ${C - 14} 452 ${C} 444 ${C + 10} C438 ${C + 20} 448 ${C + 26} 452 ${C + 30} L${TROMMELFELL_X - 6} ${C + 30} Z`}
          fill={F.kupfer}
          stroke={F.kupferHell}
          strokeWidth="3"
        />
      </g>
      <g className="ohrenschmalz-wattestaebchen-stab">
        <Wattestaebchen x={442} y={C} />
      </g>

      <Unterzeile x={690} y={96} anker="end">
        Trommelfell
      </Unterzeile>
      <Zeiger von={[650, 106]} nach={[TROMMELFELL_X - 4, C - 24]} />
      <Folge ab={3.6}>
        <Unterzeile x={360} y={396} anker="middle" farbe={F.kupferHell}>
          kann Haut und Trommelfell verletzen
        </Unterzeile>
      </Folge>

      <Folge ab={4.4}>
        <rect x="40" y="450" width="640" height="210" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
        <g transform="translate(130 556)">
          <Hoergeraet />
        </g>
        {/* Ohrstöpsel / In-Ear-Kopfhörer */}
        <g transform="translate(250 556)">
          <circle cx="0" cy="-10" r="30" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <ellipse cx="-30" cy="-10" rx="10" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="3" />
          <rect x="6" y="12" width="16" height="50" rx="8" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        </g>
        <Etikett x={330} y={548}>
          Hörgerät, Ohrstöpsel
        </Etikett>
        <Unterzeile x={330} y={584}>
          verschließen den Gehörgang
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
