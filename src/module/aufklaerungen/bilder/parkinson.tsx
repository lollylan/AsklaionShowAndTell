import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';
import { Gehirn } from './nerven-teile';

/** Nervenende (links) und Empfängerzelle (rechts) mit Dopamin dazwischen; `punkte` sind Lagen im Spalt. */
function Spalt({ x, punkte, flussDauer }: { x: number; punkte: [number, number][]; flussDauer: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M20 560 L96 560 Q130 560 130 600 Q130 640 96 640 L20 640" {...KONTUR} fill={F.petrol} />
      <path d="M290 560 L214 560 Q190 580 190 600 Q190 620 214 640 L290 640" {...KONTUR} fill={F.petrolDunkel} />
      {[574, 600, 626].map((y) => (
        <Fluss key={y} d={`M134 ${y} L184 ${y}`} farbe={F.creme} breite={8} dauer={flussDauer} />
      ))}
      {punkte.map(([px, py]) => (
        <circle key={`${px}-${py}`} cx={px} cy={py} r="7" fill={F.creme} />
      ))}
    </g>
  );
}

/** Parkinson: In der schwarzen Substanz gehen Dopamin-Zellen zugrunde, es fehlt Dopamin. */
export default function Parkinson() {
  return (
    <Zeichnung titel="Gehirn von der Seite: Tief im Hirnstamm liegt die schwarze Substanz, die Dopamin bildet und zur Steuerzentrale für Bewegung schickt. Darunter der Vergleich: gesund fließt viel Dopamin zwischen den Nervenzellen, bei Parkinson nur wenig">
      <g transform="translate(215 210)">
        <Gehirn>
          <ellipse cx="0" cy="-10" rx="46" ry="28" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
          <Wachsen d="M22 72 Q40 30 14 4" farbe={F.kupferHell} breite={5} dauer={1.4} ab={0.8} />
          <ellipse cx="22" cy="76" rx="20" ry="10" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        </Gehirn>
      </g>

      <Zeiger von={[430, 162]} nach={[247, 196]} />
      <Etikett x={440} y={156}>
        Steuerzentrale
      </Etikett>
      <Unterzeile x={440} y={186}>
        für Bewegung
      </Unterzeile>

      <Zeiger von={[430, 296]} nach={[251, 288]} />
      <Etikett x={440} y={296}>
        Schwarze Substanz
      </Etikett>
      <Unterzeile x={440} y={326}>
        bildet Dopamin
      </Unterzeile>

      <line x1="40" y1="456" x2="680" y2="456" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      <Folge ab={1.6}>
        <Etikett x={195} y={522} anker="middle">
          gesund
        </Etikett>
        <Spalt
          x={40}
          flussDauer={0.9}
          punkte={[
            [146, 574],
            [168, 588],
            [150, 604],
            [174, 614],
            [156, 630],
            [176, 572],
          ]}
        />
        <Unterzeile x={195} y={682} anker="middle">
          viel Dopamin
        </Unterzeile>
      </Folge>

      <Folge ab={2.6}>
        <Etikett x={525} y={522} anker="middle" farbe={F.kupferHell}>
          Parkinson
        </Etikett>
        <Spalt x={370} flussDauer={2.6} punkte={[[160, 602]]} />
        <Unterzeile x={525} y={682} anker="middle">
          wenig Dopamin
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
