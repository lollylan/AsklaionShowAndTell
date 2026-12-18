import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const X0 = 100;
const PRO_WOCHE = 46.7;
const VIER = X0 + 4 * PRO_WOCHE;

/** Über die Wochen lässt die Wirkung nach und die Gewöhnung steigt; schon nach etwa vier Wochen. */
export default function MedikamentenabhaengigkeitWochen() {
  return (
    <Zeichnung
      spiegelbar
      titel="Verlauf über zwölf Wochen täglicher Einnahme: Die Wirkung eines Schlafmittels sinkt, die Gewöhnung steigt; eine Linie markiert etwa vier Wochen. Darunter: abhängig schon nach wenigen Wochen"
    >
      <path d={`M${X0} 110 L${X0} 520 L660 520`} fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Unterzeile x={660} y={556} anker="end">
        Wochen
      </Unterzeile>

      <line x1={VIER} y1="150" x2={VIER} y2="520" stroke={F.leise} strokeWidth="3" strokeDasharray="10 10" />
      <Unterzeile x={VIER} y={138} anker="middle" farbe={F.linie}>
        etwa 4 Wochen
      </Unterzeile>

      <Wachsen d="M100 190 C200 196 300 330 660 400" farbe={F.petrolHell} breite={7} dauer={3.5} ab={0.4} />
      <Wachsen d="M100 500 C250 486 330 270 660 220" farbe={F.kupfer} breite={7} dauer={3.5} ab={0.4} />

      <Folge ab={3.4}>
        <Etikett x={660} y={446} anker="end">
          Wirkung
        </Etikett>
        <Etikett x={660} y={190} anker="end" farbe={F.kupferHell}>
          Gewöhnung
        </Etikett>
      </Folge>

      <Folge ab={4.4}>
        <Etikett x={360} y={640} anker="middle">
          Abhängig schon nach wenigen Wochen
        </Etikett>
        <Unterzeile x={360} y={676} anker="middle">
          auch bei kleiner Dosis
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
