import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Der Weg nach oben mit einer Delle: Ein Rückfall ist ein Ausrutscher, nach dem es weitergeht.
// Die Linie zeichnet sich in drei Abschnitten; unten steht, was Halt gibt.

export default function AlkoholabhaengigkeitRueckfall() {
  return (
    <Zeichnung titel="Eine Linie steigt an, fällt bei einem Rückfall kurz ab und steigt dann weiter bis zum Ziel: Leben ohne Alkohol. Ein Rückfall ist kein Scheitern; wer schnell Hilfe holt, geht weiter. Halt geben Selbsthilfegruppe, Beratung und Medikamente.">
      <Etikett x={670} y={96} anker="end">
        Leben ohne Alkohol
      </Etikett>

      <Wachsen d="M70 500 C140 480 200 420 262 362" farbe={F.petrolHell} breite={7} dauer={1.4} ab={0.6} />
      <Wachsen d="M262 362 C286 344 306 404 340 446" farbe={F.kupfer} breite={7} dauer={1.0} ab={2.0} />
      <Wachsen d="M340 446 C400 500 480 300 628 150" farbe={F.petrolHell} breite={7} dauer={1.8} ab={3.6} />
      <path d="M628 150 L600 156 M628 150 L622 178" stroke={F.petrolHell} strokeWidth="7" strokeLinecap="round" fill="none" />

      <Folge ab={2.6} von={0}>
        <circle cx="340" cy="446" r="12" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <Etikett x={250} y={506} anker="middle" farbe={F.kupferHell}>
          Rückfall
        </Etikett>
        <Unterzeile x={250} y={538} anker="middle">
          kein Scheitern
        </Unterzeile>
      </Folge>

      <Folge ab={4.2} von={0}>
        <Etikett x={480} y={470}>
          Hilfe holen
        </Etikett>
        <Unterzeile x={480} y={502}>
          und weitergehen
        </Unterzeile>
      </Folge>

      <path d="M60 584 L660 584" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Folge ab={5.4}>
        <Etikett x={360} y={636} anker="middle">
          Was Halt gibt
        </Etikett>
        <Unterzeile x={360} y={670} anker="middle">
          Selbsthilfegruppe, Beratung, Medikamente
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
