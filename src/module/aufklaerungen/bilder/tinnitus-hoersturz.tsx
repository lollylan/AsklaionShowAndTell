import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

type Punkt = [number, number];

const SCHNECKE: Punkt = [450, 430];
const DREHUNGEN = 2.5;
const BOGEN = DREHUNGEN * 2 * Math.PI;

/** Punkt auf der Spirale der Hörschnecke, außen beginnend (t = 0) bis innen (t = BOGEN). */
function spiralpunkt(t: number): Punkt {
  const r = 86 - (t / BOGEN) * 66;
  const winkel = Math.PI + t;
  return [SCHNECKE[0] + r * Math.cos(winkel), SCHNECKE[1] + r * Math.sin(winkel)];
}

const SPIRALE = (() => {
  const teile: string[] = [];
  for (let t = 0; t <= BOGEN; t += 0.1) {
    const [x, y] = spiralpunkt(t);
    teile.push(`${teile.length ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return teile.join(' ');
})();

/** Sinneszellen entlang der Schnecke; die äußeren sind geschwächt. */
const ZELLEN: { p: Punkt; schwach: boolean }[] = [];
for (let t = 0.3; t < BOGEN - 0.4; t += 0.42) {
  ZELLEN.push({ p: spiralpunkt(t), schwach: t < 5.2 });
}

const NERV = 'M462 344 C466 316 474 290 488 252';

/**
 * Ohr im Schnitt mit Hörschnecke, deren äußere Sinneszellen geschwächt sind; der Hörnerv führt
 * zum Gehirn, das das fehlende Signal „lauter dreht“ – daraus wird das Ohrgeräusch.
 */
export default function TinnitusHoersturz() {
  return (
    <Zeichnung titel="Ohr im Schnitt: Gehörgang, Trommelfell und Hörschnecke, deren Sinneszellen teils geschwächt sind. Ein Nerv führt zum Gehirn; um das Gehirn herum Wellen in Kupfer, das Ohrgeräusch, das im Gehirn lauter gedreht wird">
      {/* Gehirn */}
      <path
        d="M380 176 C372 120 420 92 470 98 C500 76 560 82 580 110 C622 116 640 160 620 192 C626 230 584 254 548 246 C520 262 470 262 446 246 C404 250 378 214 380 176 Z"
        {...KONTUR}
        fill={F.petrol}
      />
      <path
        d="M430 140 C452 128 468 150 490 136 M520 120 C536 140 560 128 574 148 M410 196 C436 186 452 210 476 196 M512 182 C530 204 556 192 578 210 M470 226 C490 214 506 230 524 222"
        fill="none"
        stroke={F.leise}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Etikett x={500} y={66} anker="middle">
        Gehirn
      </Etikett>

      {/* Hörnerv */}
      <Wachsen d={NERV} farbe={F.petrolHell} breite={8} ab={0.4} dauer={1} />
      <Fluss d={NERV} farbe={F.kupferHell} breite={8} dauer={1.2} ab={1.4} />
      <Unterzeile x={492} y={304}>
        Hörnerv
      </Unterzeile>

      {/* Gehörgang */}
      <rect x="180" y="388" width="124" height="44" fill={F.petrolDunkel} />
      <path d="M180 388 L304 388 M180 432 L304 432" {...KONTUR} />

      {/* Ohrmuschel */}
      <path
        d="M186 390 L186 322 C170 292 110 282 88 340 C74 380 92 420 98 452 C104 490 112 520 140 530 C166 538 184 522 186 498 L186 432"
        {...KONTUR}
        fill={F.creme}
      />
      <path d="M160 330 C130 322 112 350 120 380" fill="none" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      {/* Trommelfell und Gehörknöchelchen */}
      <ellipse cx="306" cy="410" rx="7" ry="34" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <path d="M314 406 L334 394 L356 402" fill="none" stroke={F.leise} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Hörschnecke */}
      <path d={SPIRALE} fill="none" stroke={F.petrolHell} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      {ZELLEN.map(({ p: [x, y], schwach }) => (
        <circle key={`${x.toFixed(0)}-${y.toFixed(0)}`} cx={x} cy={y} r="4.5" fill={schwach ? F.kupfer : F.linie} />
      ))}
      <Zeiger von={[586, 486]} nach={[534, 456]} />
      <Unterzeile x={600} y={514} anker="middle">
        Hörschnecke
      </Unterzeile>
      <Zeiger von={[450, 552]} nach={[450, 504]} />
      <Etikett x={450} y={584} anker="middle" farbe={F.kupferHell}>
        Sinneszellen geschwächt
      </Etikett>

      {/* Ohrgeräusch: Wellen um das Gehirn */}
      <Folge ab={1.6}>
        <g className="tinnitus-hoersturz-wellen">
          <path d="M356 120 Q336 172 356 224" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
          <path d="M324 104 Q296 172 324 240" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
          <path d="M292 88 Q256 172 292 256" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
          <path d="M644 120 Q664 172 644 224" fill="none" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
          <path d="M676 104 Q704 172 676 240" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
        </g>
        <Etikett x={140} y={150} anker="middle" farbe={F.kupferHell}>
          Ohrgeräusch
        </Etikett>
        <Unterzeile x={140} y={186} anker="middle">
          Gehirn dreht lauter
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
