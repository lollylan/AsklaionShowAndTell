import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Körper von vorn mit den häufigsten Stellen funktioneller Beschwerden. Die Stellen erscheinen
// in Bewegung nacheinander; unten die Kernaussage: Die Beschwerden sind echt, die Organe gesund.

/** Stelle, an der es wehtut oder stört: Punkt mit hellem Hof. */
function Stelle({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="30" fill={F.kupferHell} opacity="0.35" />
      <circle cx={x} cy={y} r="17" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

export default function KoerperbeschwerdenOhneBefund() {
  return (
    <Zeichnung titel="Körper von vorn mit markierten Stellen an Kopf, Brust, Bauch, Schulter und Knie: Schwindel, Herzklopfen, Beschwerden an Magen und Darm und Schmerzen an wechselnden Stellen. Darunter: Die Beschwerden sind echt, die Organe sind gesund.">
      <g transform="translate(20 20) scale(0.82)">
        <Koerper praefix="koerperbeschwerden-ohne-befund" />
      </g>

      <Folge ab={0.6}>
        <Stelle x={225} y={112} />
        <Zeiger von={[420, 112]} nach={[262, 112]} />
        <Etikett x={432} y={121}>
          Schwindel
        </Etikett>
      </Folge>

      <Folge ab={1.4}>
        <Stelle x={243} y={232} />
        <Zeiger von={[420, 232]} nach={[280, 232]} />
        <Etikett x={432} y={241}>
          Herzklopfen
        </Etikett>
      </Folge>

      <Folge ab={2.2}>
        <Stelle x={225} y={332} />
        <Zeiger von={[420, 332]} nach={[262, 332]} />
        <Etikett x={432} y={341}>
          Magen und Darm
        </Etikett>
      </Folge>

      <Folge ab={3.0}>
        <Stelle x={160} y={196} />
        <Stelle x={252} y={478} />
        <Zeiger von={[420, 478]} nach={[289, 478]} />
        <Etikett x={432} y={475}>
          Schmerzen
        </Etikett>
        <Unterzeile x={432} y={507}>
          an wechselnden Stellen
        </Unterzeile>
      </Folge>

      <Folge ab={4.0} von={0} dauer={1.2}>
        <Etikett x={360} y={650} anker="middle" farbe={F.kupferHell}>
          Die Beschwerden sind echt
        </Etikett>
        <Unterzeile x={360} y={686} anker="middle">
          die Organe sind gesund
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
