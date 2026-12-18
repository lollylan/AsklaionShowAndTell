import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Ohrschnitt, TROMMELFELL_X } from './ohrenschmalz-teile';

const OBEN = 200;
const UNTEN = 534;

/** Oben ein gesunder Gehörgang, in dem das Ohrenschmalz nach außen wandert; unten verschließt ein Pfropf den Gehörgang. */
export default function Ohrenschmalz() {
  return (
    <Zeichnung titel="Zwei Schnitte durch das Ohr. Oben gesund: etwas Ohrenschmalz an der Wand des Gehörgangs, es wandert von selbst nach außen. Unten ein Ohrenschmalzpfropf: er verschließt den Gehörgang vor dem Trommelfell, der Schall kommt kaum durch, man hört dumpf">
      <Etikett x={40} y={66}>
        gesund
      </Etikett>
      <Ohrschnitt c={OBEN} />
      {/* etwas Ohrenschmalz an den Wänden, eher außen */}
      {[
        [110, -24],
        [170, 25],
        [236, -25],
        [300, 24],
      ].map(([x, dy]) => (
        <ellipse key={x} cx={x} cy={OBEN + dy} rx="20" ry="6" fill={F.kupferHell} />
      ))}
      <Pfeil d={`M440 ${OBEN} L150 ${OBEN}`} farbe={F.leise} breite={4} />
      <Fluss d={`M440 ${OBEN} L150 ${OBEN}`} farbe={F.kupferHell} breite={8} dauer={2.2} />
      <Unterzeile x={690} y={66} anker="end">
        Trommelfell
      </Unterzeile>
      <Zeiger von={[640, 76]} nach={[TROMMELFELL_X - 4, OBEN - 24]} />
      <Unterzeile x={300} y={346} anker="middle">
        wandert von selbst nach außen
      </Unterzeile>

      <Etikett x={40} y={402} farbe={F.kupferHell}>
        Ohrenschmalzpfropf
      </Etikett>
      <Ohrschnitt c={UNTEN} />
      <g className="ohrenschmalz-pfropf-form">
        <path
          d={`M${TROMMELFELL_X - 6} ${UNTEN - 30} L352 ${UNTEN - 30} C336 ${UNTEN - 16} 346 ${UNTEN - 6} 334 ${UNTEN + 4} C324 ${UNTEN + 14} 344 ${UNTEN + 22} 350 ${UNTEN + 30} L${TROMMELFELL_X - 6} ${UNTEN + 30} Z`}
          fill={F.kupfer}
          stroke={F.kupferHell}
          strokeWidth="3"
        />
      </g>
      {/* Schall läuft hinein und bleibt am Pfropf hängen */}
      {[120, 190, 260].map((x, i) => (
        <Folge key={x} ab={2.4 + i * 0.4}>
          <path d={`M${x} ${UNTEN - 20} Q${x + 16} ${UNTEN} ${x} ${UNTEN + 20}`} fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        </Folge>
      ))}
      <Folge ab={3.6}>
        <Unterzeile x={360} y={692} anker="middle">
          man hört dumpf, das Ohr fühlt sich zu an
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
