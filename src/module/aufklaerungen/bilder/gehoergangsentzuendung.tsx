import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Ohrschnitt, TROMMELFELL_X } from './ohrenschmalz-teile';

// Zwei Schnitte durch das Ohr: oben gesund, unten Gehörgangsentzündung mit geschwollener,
// geröteter Haut im Gehörgang und etwas Flüssigkeit; das Mittelohr hinter dem Trommelfell bleibt
// frei. In Bewegung schwillt die Haut unten an, dann erscheint die Flüssigkeit.

const OBEN = 200;
const UNTEN = 534;

export default function Gehoergangsentzuendung() {
  return (
    <Zeichnung titel="Zwei Schnitte durch das Ohr. Oben gesund: Der Gehörgang zwischen Ohrmuschel und Trommelfell ist frei. Unten Gehörgangsentzündung: Die Haut im Gehörgang ist gerötet und geschwollen, der Gang ist eng, es tritt Flüssigkeit aus. Das Mittelohr hinter dem Trommelfell ist nicht betroffen.">
      <Etikett x={40} y={66}>
        gesund
      </Etikett>
      <Ohrschnitt c={OBEN} />
      <Unterzeile x={280} y={OBEN + 8} anker="middle" farbe={F.linie}>
        Gehörgang
      </Unterzeile>
      <Unterzeile x={690} y={66} anker="end">
        Trommelfell
      </Unterzeile>
      <Zeiger von={[640, 76]} nach={[TROMMELFELL_X - 4, OBEN - 24]} />
      <Unterzeile x={690} y={346} anker="end">
        Mittelohr: nicht betroffen
      </Unterzeile>
      <Zeiger von={[590, 322]} nach={[580, OBEN + 26]} />

      <Etikett x={40} y={402} farbe={F.kupferHell}>
        Gehörgangsentzündung
      </Etikett>
      <Ohrschnitt c={UNTEN} />
      <Folge ab={0.8} von={0} dauer={1.8}>
        <path d={`M70 ${UNTEN - 30} C150 ${UNTEN - 30} 190 ${UNTEN - 6} 280 ${UNTEN - 6} S430 ${UNTEN - 10} ${TROMMELFELL_X - 8} ${UNTEN - 30} Z`} fill={F.kupfer} />
        <path d={`M70 ${UNTEN + 30} C150 ${UNTEN + 30} 190 ${UNTEN + 6} 280 ${UNTEN + 6} S430 ${UNTEN + 10} ${TROMMELFELL_X - 8} ${UNTEN + 30} Z`} fill={F.kupfer} />
      </Folge>
      <Folge ab={2.4} von={0}>
        {[
          [96, 20],
          [130, 16],
          [64, 24],
        ].map(([x, dy]) => (
          <ellipse key={x} cx={x} cy={UNTEN + dy} rx="12" ry="5" fill={F.kupferHell} />
        ))}
      </Folge>
      <Unterzeile x={360} y={692} anker="middle">
        Haut geschwollen: Es schmerzt, juckt und läuft
      </Unterzeile>
    </Zeichnung>
  );
}
