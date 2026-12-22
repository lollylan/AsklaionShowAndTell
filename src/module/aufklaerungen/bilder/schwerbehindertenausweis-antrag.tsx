import { Etikett, F, Fluss, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/** Antrag und Befunde laufen beim Amt zusammen; daraus wird der Bescheid und ab GdB 50 der Ausweis. */
export default function SchwerbehindertenausweisAntrag() {
  return (
    <Zeichnung titel="Ablauf des Antrags: Sie stellen den Antrag beim Versorgungsamt, das Amt holt Befunde bei Ärzten und Kliniken ein, dann kommt der Bescheid mit dem Grad der Behinderung und ab einem Grad von 50 der Ausweis">
      <rect x={50} y={60} width={250} height={100} rx="16" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <Etikett x={175} y={104} anker="middle">
        Ihr Antrag
      </Etikett>
      <Unterzeile x={175} y={136} anker="middle">
        Papier oder online
      </Unterzeile>

      <rect x={420} y={60} width={250} height={100} rx="16" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <Etikett x={545} y={104} anker="middle">
        Ärzte, Kliniken
      </Etikett>
      <Unterzeile x={545} y={136} anker="middle">
        schicken Befunde
      </Unterzeile>

      <Pfeil d="M175 170 Q185 250 268 288" />
      <Fluss d="M175 170 Q185 250 268 288" />
      <Folge ab={1}>
        <Pfeil d="M545 170 Q535 250 452 288" farbe={F.leise} />
        <Fluss d="M545 170 Q535 250 452 288" farbe={F.leise} ab={1} />
      </Folge>

      <Folge ab={1.6}>
        <rect x={200} y={270} width={320} height={110} rx="16" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <Etikett x={360} y={318} anker="middle">
          Versorgungsamt
        </Etikett>
        <Unterzeile x={360} y={350} anker="middle" farbe={F.linie}>
          prüft nach Aktenlage
        </Unterzeile>
      </Folge>

      <Folge ab={2.8}>
        <Pfeil d="M360 390 L360 428" farbe={F.leise} />
        <rect x={200} y={440} width={320} height={100} rx="16" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
        <Etikett x={360} y={484} anker="middle">
          Bescheid
        </Etikett>
        <Unterzeile x={360} y={516} anker="middle">
          mit Grad der Behinderung
        </Unterzeile>
      </Folge>

      <Folge ab={4}>
        <Pfeil d="M360 550 L360 588" farbe={F.kupferHell} />
        <rect x={200} y={600} width={320} height={80} rx="16" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
        <Etikett x={360} y={650} anker="middle">
          Ausweis ab GdB 50
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
