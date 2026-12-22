import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Der Weg aus der Abhängigkeit als vier Stationen untereinander: Gespräch, Entzug, Entwöhnung,
// Nachsorge. Die Verbindungslinie wächst von oben nach unten, die Stationen erscheinen der Reihe nach.

const X = 120;
const STATIONEN = [130, 285, 440, 595];

function Station({
  nr,
  titel,
  zusatz,
  children,
}: {
  nr: number;
  titel: string;
  zusatz: string;
  children: ReactNode;
}) {
  const y = STATIONEN[nr];
  return (
    <Folge ab={0.6 + nr * 1.0}>
      <circle cx={X} cy={y} r="50" {...KONTUR} fill={nr === 3 ? F.petrol : F.petrolDunkel} />
      <g transform={`translate(${X} ${y})`}>{children}</g>
      <Etikett x={200} y={y - 4}>
        {titel}
      </Etikett>
      <Unterzeile x={200} y={y + 28}>
        {zusatz}
      </Unterzeile>
    </Folge>
  );
}

export default function AlkoholabhaengigkeitWeg() {
  return (
    <Zeichnung titel="Der Weg aus der Alkoholabhängigkeit in vier Stationen: erstens das Gespräch in der Praxis oder Suchtberatung, zweitens der ärztlich begleitete Entzug, drittens die Entwöhnung über mehrere Wochen, viertens Nachsorge und Selbsthilfegruppe für mindestens ein Jahr.">
      <Wachsen d={`M${X} ${STATIONEN[0]} L${X} ${STATIONEN[3]}`} farbe={F.leise} breite={6} dauer={3.4} ab={0.6} />

      {/* Gespräch: Sprechblase */}
      <Station nr={0} titel="Gespräch" zusatz="Praxis oder Suchtberatung">
        <path d="M-26 -20 L26 -20 Q30 -20 30 -16 L30 8 Q30 12 26 12 L-4 12 L-16 26 L-14 12 L-26 12 Q-30 12 -30 8 L-30 -16 Q-30 -20 -26 -20 Z" {...KONTUR} />
      </Station>

      {/* Entzug: Kreuz für die ärztliche Begleitung */}
      <Station nr={1} titel="Entzug" zusatz="ärztlich begleitet">
        <path d="M-8 -26 L8 -26 L8 -8 L26 -8 L26 8 L8 8 L8 26 L-8 26 L-8 8 L-26 8 L-26 -8 L-8 -8 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      </Station>

      {/* Entwöhnung: Stufen nach oben */}
      <Station nr={2} titel="Entwöhnung" zusatz="mehrere Wochen, Klinik oder ambulant">
        <path d="M-28 22 L-10 22 L-10 6 L8 6 L8 -10 L26 -10 L26 -24" {...KONTUR} />
      </Station>

      {/* Nachsorge: Menschen im Kreis */}
      <Station nr={3} titel="Nachsorge, Selbsthilfe" zusatz="mindestens ein Jahr">
        <circle cx="-18" cy="-8" r="9" fill={F.linie} />
        <circle cx="18" cy="-8" r="9" fill={F.linie} />
        <circle cx="0" cy="-16" r="9" fill={F.linie} />
        <path d="M-32 24 Q-18 0 -4 24 M4 24 Q18 0 32 24" {...KONTUR} />
      </Station>
    </Zeichnung>
  );
}
