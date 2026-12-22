import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Zyklustagebuch über zwei Monate: Das Muster wiederholt sich – Regel am Anfang, Beschwerden
// in den Tagen davor, dazwischen gute Tage.

const X0 = 66;
const B = 21;

function Monat({ y }: { y: number }) {
  return (
    <g>
      {Array.from({ length: 28 }, (_, i) => {
        const tag = i + 1;
        const farbe = tag <= 5 ? F.kupfer : tag >= 20 ? F.kupferHell : F.petrol;
        return <rect key={tag} x={X0 + i * B} y={y} width="17" height="40" rx="4" fill={farbe} stroke={F.leise} strokeWidth="1.5" />;
      })}
    </g>
  );
}

export default function PmsTagebuch() {
  return (
    <Zeichnung titel="Zyklustagebuch über zwei Monate, ein Kästchen je Tag: In beiden Monaten liegt die Regel am Anfang, die Beschwerden liegen in den Tagen vor der nächsten Regel, dazwischen sind gute Tage. Zwei bis drei Monate jeden Tag eintragen">
      <Etikett x={60} y={90}>
        Zyklustagebuch
      </Etikett>
      <Unterzeile x={60} y={124}>
        2 bis 3 Monate jeden Tag eintragen
      </Unterzeile>

      <Folge ab={0.5}>
        <Unterzeile x={60} y={220}>
          1. Monat
        </Unterzeile>
        <Monat y={236} />
      </Folge>
      <Folge ab={1.5}>
        <Unterzeile x={60} y={360}>
          2. Monat
        </Unterzeile>
        <Monat y={376} />
      </Folge>

      <Folge ab={2.5}>
        <rect x="60" y="500" width="30" height="30" rx="6" fill={F.kupfer} stroke={F.leise} strokeWidth="1.5" />
        <Etikett x={106} y={524}>
          Regel
        </Etikett>
        <rect x="60" y="560" width="30" height="30" rx="6" fill={F.kupferHell} stroke={F.leise} strokeWidth="1.5" />
        <Etikett x={106} y={584}>
          Beschwerden
        </Etikett>
        <rect x="60" y="620" width="30" height="30" rx="6" fill={F.petrol} stroke={F.leise} strokeWidth="1.5" />
        <Etikett x={106} y={644}>
          gute Tage
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
