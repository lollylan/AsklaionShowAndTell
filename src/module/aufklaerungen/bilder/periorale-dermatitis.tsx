import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Gesicht von vorn: Knötchen und Pusteln rund um den Mund, neben der Nase und an den Augen;
// direkt um die Lippen bleibt ein schmaler Streifen frei. In Bewegung erscheinen die Knötchen
// in drei Schüben: erst um den Mund, dann neben der Nase, zuletzt an den Augen.

const MUND: [number, number] = [360, 408];

/** Knötchen auf zwei Ringen um den Mund, außerhalb des freien Streifens. */
const UM_DEN_MUND: [number, number, number][] = [];
for (let i = 0; i < 26; i++) {
  const winkel = (i * 360) / 26 + (i % 2) * 5;
  const ring = i % 2;
  const rx = 96 + ring * 26;
  const ry = 58 + ring * 24;
  const x = MUND[0] + rx * Math.cos((winkel * Math.PI) / 180);
  const y = MUND[1] + 6 + ry * Math.sin((winkel * Math.PI) / 180);
  if (y < 356 && Math.abs(x - MUND[0]) < 44) continue; // unter der Nase frei lassen
  UM_DEN_MUND.push([Math.round(x), Math.round(y), 5 + (i % 3)]);
}
const NASE: [number, number, number][] = [
  [314, 318, 6],
  [300, 338, 5],
  [406, 318, 6],
  [420, 338, 5],
  [292, 302, 4],
  [428, 302, 4],
];
const AUGEN: [number, number, number][] = [
  [250, 236, 5],
  [236, 222, 4],
  [470, 236, 5],
  [484, 222, 4],
];

function Knoetchen({ punkte }: { punkte: [number, number, number][] }) {
  return (
    <g>
      {punkte.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.kupfer} />
      ))}
    </g>
  );
}

export default function PerioraleDermatitis() {
  return (
    <Zeichnung titel="Gesicht von vorn: kleine rote Knötchen rund um den Mund, neben der Nase und an den Augen. Direkt um die Lippen bleibt ein schmaler Streifen Haut frei">
      {/* Gesicht */}
      <ellipse cx="360" cy="300" rx="172" ry="218" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      {/* Augen und Brauen */}
      <path d="M266 206 Q296 188 326 206 M394 206 Q424 188 454 206" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <path d="M270 172 Q296 158 324 168 M396 168 Q424 158 450 172" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      {/* Nase */}
      <path d="M352 220 Q344 290 326 316 Q340 336 360 330 Q380 336 394 316 Q376 290 368 220" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      {/* geröteter Hof um den Mund */}
      <ellipse cx={MUND[0]} cy={MUND[1] + 6} rx="136" ry="96" fill={F.kupfer} opacity="0.22" />
      {/* freier Streifen */}
      <ellipse cx={MUND[0]} cy={MUND[1]} rx="78" ry="40" fill={F.petrol} stroke={F.leise} strokeWidth="2" strokeDasharray="5 7" />
      {/* Lippen */}
      <path d="M302 408 Q332 386 360 396 Q388 386 418 408 Q388 434 360 434 Q332 434 302 408 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M302 408 Q360 416 418 408" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />

      <Folge ab={0.6} von={0}>
        <Knoetchen punkte={UM_DEN_MUND} />
      </Folge>
      <Folge ab={2} von={0}>
        <Knoetchen punkte={NASE} />
      </Folge>
      <Folge ab={3.2} von={0}>
        <Knoetchen punkte={AUGEN} />
      </Folge>

      <Unterzeile x={40} y={52}>
        auch neben der Nase
      </Unterzeile>
      <Unterzeile x={40} y={80}>
        und an den Augen
      </Unterzeile>
      <Zeiger von={[150, 92]} nach={[240, 226]} />

      <Etikett x={40} y={590}>
        Knötchen und Pusteln
      </Etikett>
      <Zeiger von={[170, 562]} nach={[252, 452]} />

      <Etikett x={680} y={590} anker="end">
        Freier Streifen
      </Etikett>
      <Unterzeile x={680} y={620} anker="end">
        direkt um die Lippen
      </Unterzeile>
      <Zeiger von={[590, 562]} nach={[432, 420]} />

      <Etikett x={360} y={682} anker="middle" farbe={F.kupferHell}>
        Brennt und spannt
      </Etikett>
    </Zeichnung>
  );
}
