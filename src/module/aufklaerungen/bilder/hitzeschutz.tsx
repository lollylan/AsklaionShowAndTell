import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Was Hitze mit dem Körper macht: Die Sonne heizt auf, der Körper schwitzt (Tropfen laufen in
// Bewegung herab) und verliert Wasser und Salz, die Gefäße weiten sich, der Blutdruck sinkt.
// Im Alter sind Durst und Schwitzen schwächer.

const TROPFEN: [number, number][] = [
  [292, 250],
  [428, 262],
  [300, 356],
  [424, 372],
  [312, 452],
];

export default function Hitzeschutz() {
  return (
    <Zeichnung titel="Bei Hitze schwitzt der Körper und verliert Wasser und Salz, die Hautgefäße weiten sich und der Blutdruck sinkt. Im Alter sind Durst und Schwitzen schwächer, die Hitze staut sich leichter.">
      {/* Sonne */}
      <circle cx="590" cy="120" r="46" fill={F.kupfer} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((w) => (
        <path key={w} d="M590 52 L590 30" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" transform={`rotate(${w} 590 120)`} />
      ))}

      {/* Mensch */}
      <circle cx="360" cy="170" r="52" {...KONTUR} fill={F.creme} />
      <path d="M290 250 C300 228 420 228 430 250 L446 480 C448 520 272 520 274 480 Z" {...KONTUR} fill={F.petrol} />
      <path d="M292 262 L236 400 M428 262 L484 400" {...KONTUR} strokeWidth="18" stroke={F.petrolHell} />
      {/* erweiterte Gefäße */}
      <path d="M360 262 L360 470 M360 320 L326 370 M360 350 L396 404" stroke={F.kupfer} strokeWidth="9" strokeLinecap="round" fill="none" />

      {TROPFEN.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x} ${y - 12} C${x + 10} ${y} ${x + 8} ${y + 10} ${x} ${y + 10} C${x - 8} ${y + 10} ${x - 10} ${y} ${x} ${y - 12} Z`} fill={F.linie} />
          <Fluss d={`M${x} ${y + 12} L${x} ${y + 60}`} farbe={F.linie} breite={5} dauer={1.8} />
        </g>
      ))}

      <Folge ab={0.5}>
        <Etikett x={40} y={100}>
          Schwitzen
        </Etikett>
        <Unterzeile x={40} y={130}>
          Wasser und Salz
        </Unterzeile>
        <Unterzeile x={40} y={156}>
          gehen verloren
        </Unterzeile>
        <Zeiger von={[150, 168]} nach={[288, 248]} />
      </Folge>

      <Folge ab={2}>
        <Etikett x={680} y={330} anker="end">
          Gefäße weit
        </Etikett>
        <Unterzeile x={680} y={360} anker="end">
          Blutdruck sinkt
        </Unterzeile>
        <Zeiger von={[520, 344]} nach={[398, 400]} />
      </Folge>

      <Folge ab={3.5}>
        <Etikett x={360} y={600} anker="middle" farbe={F.kupferHell}>
          Im Alter: weniger Durst
        </Etikett>
        <Unterzeile x={360} y={632} anker="middle">
          weniger Schweiß, Hitze staut sich
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
