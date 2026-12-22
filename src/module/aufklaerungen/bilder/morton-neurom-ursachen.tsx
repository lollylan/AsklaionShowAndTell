import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Querschnitt durch den Vorfuß, Blick von vorn: oben im weiten Schuh haben die fünf
// Mittelfußköpfchen Platz, unten im engen Schuh wird der Nerv dazwischen gedrückt.

function Vorfuss({ y, abstand, eng }: { y: number; abstand: number; eng: boolean }) {
  const mitte = 300;
  const xs = [-2, -1, 0, 1, 2].map((i) => mitte + i * abstand);
  const halb = abstand * 2 + 56;
  return (
    <g>
      {/* Schuh */}
      <rect x={mitte - halb - 16} y={y - 70} width={(halb + 16) * 2} height="140" rx="60" fill="none" stroke={eng ? F.kupferHell : F.leise} strokeWidth="8" />
      {/* Fuß */}
      <rect x={mitte - halb} y={y - 54} width={halb * 2} height="108" rx="50" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      {xs.map((x) => (
        <circle key={x} cx={x} cy={y} r="30" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      ))}
      {/* Nerven zwischen den Köpfchen */}
      {xs.slice(0, 4).map((x, i) => {
        const krank = eng && i === 2;
        return <circle key={x} cx={x + abstand / 2} cy={krank ? y : y + 14} r={krank ? 12 : 7} fill={krank ? F.kupfer : F.petrolHell} stroke={krank ? F.linie : 'none'} strokeWidth="3" />;
      })}
    </g>
  );
}

export default function MortonNeuromUrsachen() {
  return (
    <Zeichnung titel="Querschnitt durch den Vorfuß von vorn. Oben im weiten Schuh haben die fünf Mittelfußknochen Platz, die Nerven dazwischen liegen frei. Unten im engen Schuh werden die Knochen zusammengepresst und der Nerv dazwischen gedrückt. Hohe Absätze verlagern das Gewicht zusätzlich auf den Vorfuß">
      <Etikett x={60} y={80}>
        weiter Schuh
      </Etikett>
      <Vorfuss y={190} abstand={84} eng={false} />
      <Unterzeile x={600} y={130} anker="middle">
        Nerv hat Platz
      </Unterzeile>
      <Zeiger von={[560, 138]} nach={[342, 204]} />

      <Folge ab={1}>
        <Etikett x={60} y={370} farbe={F.kupferHell}>
          enger Schuh
        </Etikett>
        <Vorfuss y={480} abstand={62} eng />
      </Folge>
      <Folge ab={1.8}>
        <Pfeil d="M40 480 H98" farbe={F.kupfer} breite={7} />
        <Pfeil d="M560 480 H502" farbe={F.kupfer} breite={7} />
      </Folge>
      <Folge ab={2.6}>
        <Etikett x={600} y={390} anker="middle" farbe={F.kupferHell}>
          Nerv gedrückt
        </Etikett>
        <Zeiger von={[556, 400]} nach={[334, 476]} />
        <Unterzeile x={360} y={630} anker="middle">
          Hohe Absätze: mehr Gewicht auf dem Vorfuß
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
