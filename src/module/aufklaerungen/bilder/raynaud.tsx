import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Hand } from './nerven-teile';

/** Blau für die zweite Phase, bewusst in der echten Farbe (wie die Becher bei der Darmspiegelung). */
const BLAU = '#7f95d8';

const PHASEN = [
  { x: 130, farbe: F.creme, etikett: 'weiß', unterzeile: 'kein Blut', ab: 0.6 },
  { x: 360, farbe: BLAU, etikett: 'blau', unterzeile: 'wenig Sauerstoff', ab: 2.0 },
  { x: 590, farbe: F.kupfer, etikett: 'rot', unterzeile: 'wieder Blut', ab: 3.4 },
];

/** Raynaud-Anfall: Die Finger werden erst weiß, dann blau, dann rot. */
export default function Raynaud() {
  return (
    <Zeichnung titel="Ein Raynaud-Anfall in drei Schritten bei Kälte oder Stress: Die Finger werden zuerst weiß, weil kein Blut ankommt, dann blau, weil Sauerstoff fehlt, und beim Aufwärmen rot, wenn das Blut zurückkommt. Der Daumen bleibt meist frei">
      <Etikett x={360} y={96} anker="middle">
        bei Kälte oder Stress
      </Etikett>
      <g transform="translate(360 130)" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round">
        <path d="M-14 0 L14 0 M-7 -12 L7 12 M-7 12 L7 -12" transform="translate(-200 0) scale(1.6)" />
        <path d="M-14 0 L14 0 M-7 -12 L7 12 M-7 12 L7 -12" transform="translate(200 0) scale(1.6)" />
      </g>

      {PHASEN.map((p, i) => (
        <Folge key={p.etikett} ab={p.ab}>
          <g transform={`translate(${p.x + 22} 300)`}>
            <g transform="scale(0.85)">
              <Hand spitzen={p.farbe} />
            </g>
          </g>
          <Etikett x={p.x} y={500} anker="middle" farbe={i === 2 ? F.kupferHell : F.linie}>
            {p.etikett}
          </Etikett>
          <Unterzeile x={p.x} y={534} anker="middle">
            {p.unterzeile}
          </Unterzeile>
        </Folge>
      ))}

      <Folge ab={1.6}>
        <Pfeil d="M222 330 L274 330" farbe={F.leise} />
      </Folge>
      <Folge ab={3.0}>
        <Pfeil d="M452 330 L504 330" farbe={F.leise} />
      </Folge>

      <line x1="40" y1="590" x2="680" y2="590" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Unterzeile x={360} y={640} anker="middle">
        Minuten bis etwa eine halbe Stunde
      </Unterzeile>
    </Zeichnung>
  );
}
