import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Handtuch } from './haut-infekte-teile';
import { Waschmaschine, Zahnbuerste } from './infekte-darm-keime-teile';

// Oben, was während der Sanierung täglich gewechselt wird; unten die Kontrollabstriche auf der
// Zeitachse: frühestens drei Tage nach dem Ende, nach drei bis sechs Monaten, nach einem Jahr.

const PUNKTE = [90, 250, 430, 620];
const ACHSE = 520;

function Tupfer({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x} ${ACHSE - 24} L${x + 22} ${ACHSE - 78}`} stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx={x + 24} cy={ACHSE - 84} rx="9" ry="14" fill={F.creme} stroke={F.linie} strokeWidth="3" transform={`rotate(22 ${x + 24} ${ACHSE - 84})`} />
    </g>
  );
}

export default function MrsaKontrolle() {
  const [p0, p1, p2, p3] = PUNKTE;
  return (
    <Zeichnung titel="Während der Sanierung täglich wechseln: Bettwäsche und Handtücher, Zahnbürste und Kamm; gewaschen wird bei mindestens 60 Grad. Danach die Kontrollabstriche: frühestens drei Tage nach dem Ende, nach drei bis sechs Monaten und nach einem Jahr." spiegelbar>
      <Etikett x={360} y={62} anker="middle">
        Täglich wechseln
      </Etikett>
      <g transform="translate(130 160) scale(0.8)">
        <Handtuch />
      </g>
      <g transform="translate(360 160) scale(0.8)">
        <Zahnbuerste />
      </g>
      <g transform="translate(590 156) scale(0.62)">
        <Waschmaschine />
      </g>
      <Unterzeile x={130} y={250} anker="middle">
        Wäsche, Handtuch
      </Unterzeile>
      <Unterzeile x={360} y={250} anker="middle">
        Zahnbürste, Kamm
      </Unterzeile>
      <Unterzeile x={590} y={250} anker="middle">
        60 Grad
      </Unterzeile>

      <path d="M60 300 L660 300" stroke={F.leise} strokeWidth="2" strokeDasharray="5 8" />

      <Etikett x={360} y={364} anker="middle" farbe={F.kupferHell}>
        Kontrollabstriche
      </Etikett>

      <Wachsen d={`M${p0} ${ACHSE} L${p3 + 40} ${ACHSE}`} farbe={F.linie} breite={5} dauer={3} ab={0.4} />
      <circle cx={p0} cy={ACHSE} r="12" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <Unterzeile x={p0} y={ACHSE + 44} anker="middle">
        Ende
      </Unterzeile>

      {[
        [p1, 'ab 3 Tagen', 1.2],
        [p2, '3 bis 6 Monate', 2.1],
        [p3, '1 Jahr', 3.0],
      ].map(([x, text, ab]) => (
        <Folge key={x as number} ab={ab as number}>
          <Tupfer x={x as number} />
          <circle cx={x as number} cy={ACHSE} r="12" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
          <Unterzeile x={x as number} y={ACHSE + 44} anker="middle">
            {text}
          </Unterzeile>
        </Folge>
      ))}

      <Etikett x={360} y={640} anker="middle">
        Alle unauffällig: Keim ist weg
      </Etikett>
      <Unterzeile x={360} y={672} anker="middle">
        trotzdem weiter Bescheid sagen
      </Unterzeile>
    </Zeichnung>
  );
}
