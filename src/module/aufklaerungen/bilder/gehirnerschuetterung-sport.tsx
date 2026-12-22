import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const STUFEN = ['Lockere Ausdauer', 'Übungen der Sportart', 'Ohne Körperkontakt', 'Volles Training', 'Wettkampf'];

/** Fünf Stufen zurück zum Sport, von unten links nach oben rechts. */
export default function GehirnerschuetterungSport() {
  const mitten = STUFEN.map((_, i) => [95 + i * 70, 565 - i * 95] as const);
  const weg = mitten.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  return (
    <Zeichnung titel="Fünf Stufen zurück zum Sport nach einer Gehirnerschütterung: lockere Ausdauer, Übungen der Sportart, Training ohne Körperkontakt, volles Training, Wettkampf. Jede Stufe dauert mindestens einen Tag; kommen Beschwerden zurück, geht es eine Stufe zurück">
      <Etikett x={40} y={76}>
        Jede Stufe:
      </Etikett>
      <Unterzeile x={40} y={110}>
        mindestens einen Tag
      </Unterzeile>

      <Wachsen d={weg} farbe={F.leise} breite={4} dauer={3} ab={0.4} />

      {STUFEN.map((text, i) => {
        const [x, y] = mitten[i];
        const letzte = i === STUFEN.length - 1;
        return (
          <Folge key={text} ab={0.5 + i * 0.6}>
            <rect x={x - 35} y={y - 35} width="70" height="70" rx="14" fill={letzte ? F.kupfer : F.petrol} stroke={F.linie} strokeWidth="4" />
            <Etikett x={x} y={y + 10} anker="middle">
              {i + 1}
            </Etikett>
            <Etikett x={x + 54} y={y + 10} farbe={letzte ? F.kupferHell : F.linie}>
              {text}
            </Etikett>
          </Folge>
        );
      })}

      <Folge ab={3.8}>
        <Pfeil d="M96 676 Q60 676 60 646" farbe={F.kupferHell} breite={4} />
        <Unterzeile x={112} y={684} farbe={F.kupferHell}>
          Beschwerden wieder da? Eine Stufe zurück.
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
