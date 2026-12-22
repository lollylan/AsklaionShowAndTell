import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Zeitstrahl: Rezept am Tag 0, Beginn bis Tag 28 (dringlich bis Tag 14), danach verfällt es.
// Darunter die Termine mit höchstens 14 Tagen Abstand.

const LINKS = 80;
const TAG = 17; // Pixel je Tag
const Y = 250;

function x(tag: number) {
  return LINKS + tag * TAG;
}

export default function HeilmittelverordnungFristen() {
  return (
    <Zeichnung spiegelbar titel="Fristen der Heilmittelverordnung: Die Behandlung muss innerhalb von 28 Tagen nach dem Ausstellen beginnen, bei dringlichem Bedarf innerhalb von 14 Tagen. Danach verfällt das Rezept. Zwischen zwei Terminen sollen höchstens 14 Tage liegen.">
      <Etikett x={360} y={70} anker="middle">
        Wann muss es losgehen?
      </Etikett>

      {/* Zeitstrahl */}
      <line x1={x(0)} y1={Y} x2={x(34)} y2={Y} stroke={F.petrolDunkel} strokeWidth="26" strokeLinecap="round" />
      <Wachsen d={`M${x(0)} ${Y} L${x(28)} ${Y}`} farbe={F.petrolHell} breite={26} dauer={2.4} ab={0.4} />
      <Folge ab={3}>
        <line x1={x(28) + 14} y1={Y} x2={x(34)} y2={Y} stroke={F.kupfer} strokeWidth="26" strokeLinecap="round" />
        <Etikett x={x(31)} y={Y - 34} anker="middle" farbe={F.kupferHell}>
          verfällt
        </Etikett>
      </Folge>

      {/* Marken */}
      <circle cx={x(0)} cy={Y} r="20" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <Etikett x={x(0) - 20} y={Y - 44}>
        Rezept
      </Etikett>

      <Folge ab={1.4}>
        <line x1={x(14)} y1={Y - 26} x2={x(14)} y2={Y + 44} stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={x(14)} y={Y + 76} anker="middle" farbe={F.kupferHell}>
          14 Tage
        </Etikett>
        <Unterzeile x={x(14)} y={Y + 106} anker="middle">
          wenn dringlich
        </Unterzeile>
      </Folge>
      <Folge ab={2.6}>
        <line x1={x(28)} y1={Y - 26} x2={x(28)} y2={Y + 44} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={x(28)} y={Y + 76} anker="middle">
          28 Tage
        </Etikett>
        <Unterzeile x={x(28)} y={Y + 106} anker="middle">
          spätester Beginn
        </Unterzeile>
      </Folge>

      {/* Abstand zwischen den Terminen */}
      <Folge ab={4}>
        <line x1="60" y1="420" x2="660" y2="420" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <Etikett x={360} y={476} anker="middle">
          Zwischen zwei Terminen
        </Etikett>
        <line x1="170" y1="560" x2="550" y2="560" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
        {[170, 296, 422, 550].map((cx) => (
          <circle key={cx} cx={cx} cy={560} r="18" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        ))}
        <path d="M300 596 L300 612 L418 612 L418 596" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={360} y={654} anker="middle" farbe={F.kupferHell}>
          höchstens 14 Tage Pause
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
