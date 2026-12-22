import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const ZEILEN: { y: number; was: string; links: string; rechts: string }[] = [
  { y: 372, was: 'Beginn', links: 'schlagartig', rechts: 'langsam' },
  { y: 468, was: 'Alter', links: 'oft Jugendliche', rechts: 'meist Erwachsene' },
  { y: 564, was: 'dazu', links: 'Übelkeit', rechts: 'Fieber, Brennen' },
];

/** Zwei Spalten: Hodenverdrehung (Schmerz schlagartig) gegen Nebenhodenentzündung (Schmerz langsam). */
export default function HodenschmerzVergleich() {
  return (
    <Zeichnung titel="Vergleich in zwei Spalten. Links die Hodenverdrehung: Der Schmerz ist schlagartig da, oft bei Jugendlichen, dazu Übelkeit. Rechts die Nebenhodenentzündung: Der Schmerz kommt langsam, meist bei Erwachsenen, dazu Fieber und Brennen beim Wasserlassen. Im Zweifel entscheidet der Ultraschall oder die Operation">
      <rect x="40" y="40" width="310" height="586" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
      <rect x="370" y="40" width="310" height="586" rx="22" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="2" />
      <Etikett x={195} y={92} anker="middle" farbe={F.kupferHell}>
        Verdrehung
      </Etikett>
      <Etikett x={525} y={92} anker="middle">
        Entzündung
      </Etikett>

      {/* Schmerzverlauf */}
      <path d="M80 280 L310 280 M410 280 L640 280" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Wachsen d="M80 272 L130 272 L140 140 L310 134" farbe={F.kupfer} breite={6} dauer={1} ab={0.6} />
      <Wachsen d="M410 272 C500 266 560 220 640 140" farbe={F.petrolHell} breite={6} dauer={3} ab={0.6} />
      <Unterzeile x={195} y={312} anker="middle">
        Schmerz
      </Unterzeile>
      <Unterzeile x={525} y={312} anker="middle">
        Schmerz
      </Unterzeile>

      {ZEILEN.map((z, i) => (
        <Folge key={z.y} ab={1.8 + i * 0.8}>
          <Unterzeile x={195} y={z.y} anker="middle">
            {z.was}
          </Unterzeile>
          <Etikett x={195} y={z.y + 34} anker="middle" farbe={F.kupferHell}>
            {z.links}
          </Etikett>
          <Unterzeile x={525} y={z.y} anker="middle">
            {z.was}
          </Unterzeile>
          <Etikett x={525} y={z.y + 34} anker="middle">
            {z.rechts}
          </Etikett>
        </Folge>
      ))}

      <Folge ab={4.4}>
        <Etikett x={360} y={678} anker="middle">
          im Zweifel: Ultraschall, Operation
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
