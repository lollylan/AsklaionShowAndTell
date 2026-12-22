import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Impfplan gegen Keuchhusten als Lebenslinie von oben nach unten: Säugling (drei Impfungen),
// Kind, Jugend, Erwachsene einmal; daneben abgesetzt Schwangere und enge Kontaktpersonen von
// Neugeborenen. In Bewegung wächst die Linie, die Stationen erscheinen nacheinander.

const X = 96;
const STATIONEN: { y: number; name: string; wann: string; punkte: number }[] = [
  { y: 96, name: 'Säugling', wann: 'mit 2, 4 und 11 Monaten', punkte: 3 },
  { y: 206, name: 'Kind', wann: 'mit 5 bis 6 Jahren', punkte: 1 },
  { y: 316, name: 'Jugend', wann: 'zwischen 9 und 16 Jahren', punkte: 1 },
  { y: 426, name: 'Erwachsene', wann: 'einmal, mit Tetanus und Diphtherie', punkte: 1 },
];
const EXTRA: { y: number; name: string; wann: string }[] = [
  { y: 556, name: 'Schwangere', wann: 'in jeder Schwangerschaft' },
  { y: 656, name: 'Nah am Neugeborenen', wann: 'alle 10 Jahre auffrischen' },
];

export default function KeuchhustenImpfung() {
  return (
    <Zeichnung titel="Impfungen gegen Keuchhusten im Lauf des Lebens: Säuglinge mit zwei, vier und elf Monaten, Auffrischung mit fünf bis sechs Jahren und zwischen neun und sechzehn Jahren, Erwachsene einmal zusammen mit Tetanus und Diphtherie. Zusätzlich: Schwangere in jeder Schwangerschaft, enge Kontaktpersonen von Neugeborenen alle zehn Jahre.">
      <Wachsen d={`M${X} 70 L${X} 460`} farbe={F.leise} breite={5} dauer={3.6} />
      {STATIONEN.map(({ y, name, wann, punkte }, i) => (
        <Folge key={name} ab={0.3 + i * 1}>
          {Array.from({ length: punkte }, (_, p) => (
            <circle key={p} cx={X + p * 30} cy={y - 8} r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
          ))}
          <Etikett x={X + 100} y={y}>
            {name}
          </Etikett>
          <Unterzeile x={X + 100} y={y + 32}>
            {wann}
          </Unterzeile>
        </Folge>
      ))}

      <path d="M60 496 L660 496" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {EXTRA.map(({ y, name, wann }, i) => (
        <Folge key={name} ab={4.4 + i * 0.9}>
          <circle cx={X} cy={y - 8} r="13" fill="none" stroke={F.kupferHell} strokeWidth="5" />
          <path d={`M${X - 6} ${y - 8} L${X + 6} ${y - 8} M${X} ${y - 14} L${X} ${y - 2}`} stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
          <Etikett x={X + 100} y={y} farbe={F.kupferHell}>
            {name}
          </Etikett>
          <Unterzeile x={X + 100} y={y + 32}>
            {wann}
          </Unterzeile>
        </Folge>
      ))}
    </Zeichnung>
  );
}
