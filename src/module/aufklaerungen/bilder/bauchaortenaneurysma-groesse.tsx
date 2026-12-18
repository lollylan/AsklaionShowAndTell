import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const STUFEN: {
  x: number;
  r: number;
  farbe: string;
  titel: string;
  groesse: string;
  zeile: string;
  warn?: boolean;
}[] = [
  { x: 120, r: 36, farbe: F.petrol, titel: 'normal', groesse: 'unter 3 cm', zeile: 'kein Aneurysma' },
  { x: 330, r: 66, farbe: F.kupferHell, titel: 'kontrollieren', groesse: '3 bis 5,4 cm', zeile: 'mit Ultraschall' },
  { x: 575, r: 104, farbe: F.kupfer, titel: 'behandeln', groesse: 'ab 5,5 cm', zeile: 'Stent oder OP', warn: true },
];

/** Querschnitt der Bauchschlagader in drei Größen und was jeweils geschieht. */
export default function BauchaortenaneurysmaGroesse() {
  return (
    <Zeichnung
      spiegelbar
      titel="Die Bauchschlagader im Querschnitt in drei Größen: unter drei Zentimetern normal; von drei bis 5,4 Zentimetern wird sie mit Ultraschall kontrolliert, je größer, desto häufiger; ab 5,5 Zentimetern wird sie mit Stent oder Operation behandelt, bei Frauen schon ab etwa fünf Zentimetern"
    >
      <Etikett x={360} y={70} anker="middle">
        Wie weit ist die Schlagader?
      </Etikett>

      {STUFEN.map((s, i) => (
        <Folge key={s.titel} ab={0.6 + i * 1.1}>
          <circle cx={s.x} cy={290} r={s.r} fill={s.farbe} stroke={F.linie} strokeWidth="4" />
          <circle cx={s.x} cy={290} r={s.r * 0.6} fill={F.petrolDunkel} />
          <Etikett x={s.x} y={470} anker="middle" farbe={s.warn ? F.kupferHell : F.linie}>
            {s.titel}
          </Etikett>
          <Unterzeile x={s.x} y={504} anker="middle" farbe={F.linie}>
            {s.groesse}
          </Unterzeile>
          <Unterzeile x={s.x} y={536} anker="middle">
            {s.zeile}
          </Unterzeile>
        </Folge>
      ))}

      <Folge ab={1.4}>
        <Pfeil d="M168 290 L248 290" farbe={F.leise} breite={4} />
      </Folge>
      <Folge ab={2.5}>
        <Pfeil d="M408 290 L456 290" farbe={F.leise} breite={4} />
      </Folge>

      <Folge ab={3.8}>
        <Unterzeile x={360} y={630} anker="middle">
          Je größer, desto öfter kontrollieren.
        </Unterzeile>
        <Unterzeile x={360} y={664} anker="middle">
          Frauen: behandeln schon ab etwa 5 cm.
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
