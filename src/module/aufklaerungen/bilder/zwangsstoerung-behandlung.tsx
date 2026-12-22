import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Zwei Verläufe der Anspannung. Oben: Die Zwangshandlung senkt sie sofort, aber sie kommt
// jedes Mal wieder. Unten: In der Übung wird ausgehalten, die Anspannung sinkt von selbst und
// fällt bei späteren Übungen immer niedriger aus. In Bewegung zeichnen sich die Kurven.

const ZACKEN =
  'M90 290 C130 290 150 170 190 160 L205 160 C215 250 225 280 245 285 C285 288 300 172 340 162 L355 162 C365 250 375 280 395 285 C435 288 450 174 490 164 L505 164 C515 250 525 280 545 285 C585 288 600 190 640 170';
const ERSTE = 'M90 600 C130 600 150 480 200 470 C300 455 400 530 500 578 S620 598 650 600';
const ZWEITE = 'M90 600 C130 600 150 525 200 520 C280 512 350 565 430 588 S600 600 650 602';
const DRITTE = 'M90 600 C130 600 155 562 200 560 C260 558 320 588 380 596 S560 603 650 603';

export default function ZwangsstoerungBehandlung() {
  return (
    <Zeichnung
      titel="Zwei Verläufe der Anspannung über die Zeit. Oben mit Zwangshandlung: Die Anspannung fällt sofort ab, steigt aber immer wieder an. Unten in der Übung ohne Zwangshandlung: Die Anspannung sinkt nach einer Weile von selbst und ist bei späteren Übungen deutlich niedriger."
    >
      <Etikett x={90} y={62} farbe={F.kupferHell}>
        Mit Zwangshandlung
      </Etikett>
      <Unterzeile x={90} y={92}>
        kurz besser, dann wieder Angst
      </Unterzeile>
      <line x1="90" y1="116" x2="90" y2="300" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <line x1="90" y1="300" x2="650" y2="300" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Unterzeile x={102} y={136}>
        Anspannung
      </Unterzeile>
      <Wachsen d={ZACKEN} farbe={F.kupfer} breite={6} dauer={3.5} ab={0.4} />
      {[205, 355, 505].map((x, i) => (
        <Folge key={x} ab={1 + i * 1} von={0}>
          <circle cx={x} cy={x === 205 ? 160 : x === 355 ? 162 : 164} r="9" fill={F.kupferHell} />
        </Folge>
      ))}

      <Etikett x={90} y={372}>
        Übung: aushalten
      </Etikett>
      <Unterzeile x={90} y={404}>
        die Anspannung sinkt von selbst
      </Unterzeile>
      <line x1="90" y1="430" x2="90" y2="606" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <line x1="90" y1="606" x2="650" y2="606" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Wachsen d={DRITTE} farbe={F.petrolHell} breite={5} dauer={1.6} ab={7.6} />
      <Wachsen d={ZWEITE} farbe={F.leise} breite={5} dauer={1.8} ab={6} />
      <Wachsen d={ERSTE} farbe={F.linie} breite={7} dauer={2} ab={4.2} />
      <Etikett x={236} y={456}>
        erste Übung
      </Etikett>
      <Unterzeile x={650} y={520} anker="end">
        später immer weniger
      </Unterzeile>

      <Unterzeile x={650} y={646} anker="end">
        Zeit
      </Unterzeile>
    </Zeichnung>
  );
}
