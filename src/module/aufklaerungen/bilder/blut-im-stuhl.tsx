import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Übersicht: Die Farbe des Blutes verrät, aus welcher Höhe es ungefähr kommt.
// Links der Verdauungsweg (Magen, Dünndarm, Dickdarm, After), rechts die drei Farben.

const DUENNDARM =
  'M352 190 C404 198 398 252 350 258 C300 264 286 300 300 338 C312 372 180 352 180 384 C180 416 320 398 320 430 C320 462 180 444 180 476 C180 506 150 524 124 540';
const DICKDARM =
  'M120 556 L120 334 Q120 292 162 292 L338 292 Q380 292 380 334 L380 500 Q380 560 320 560 L292 560 Q250 560 250 602 L250 668';
const MAGEN =
  'M222 40 L222 102 C158 112 144 222 214 240 C270 252 318 230 328 198 L352 202 L354 176 L320 170 C302 122 268 106 250 102 L250 40';

const SCHWARZ = '#141414';
const DUNKELROT = '#8f2d2a';
const HELLROT = '#e2472f';

function Rohr({ d, breite, farbe }: { d: string; breite: number; farbe: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={F.linie} strokeWidth={breite + 8} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={farbe} strokeWidth={breite} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function Farbe({ y, farbe, name, woher }: { y: number; farbe: string; name: string; woher: string }) {
  return (
    <g>
      <circle cx="462" cy={y} r="20" fill={farbe} stroke={F.linie} strokeWidth="3" />
      <Etikett x={496} y={y + 2}>
        {name}
      </Etikett>
      <Unterzeile x={496} y={y + 34}>
        {woher}
      </Unterzeile>
    </g>
  );
}

export default function BlutImStuhl() {
  return (
    <Zeichnung titel="Der Verdauungsweg von der Speiseröhre über Magen, Dünndarm und Dickdarm bis zum After. Daneben drei Farben: Schwarzer Stuhl spricht für Blut aus dem Magen, dunkelrotes Blut für den Dickdarm, hellrotes Blut für den After.">
      <Rohr d={DUENNDARM} breite={14} farbe={F.petrolDunkel} />
      <Rohr d={DICKDARM} breite={40} farbe={F.petrol} />
      <path d={MAGEN} fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />

      <Folge ab={0.4}>
        <circle cx="262" cy="176" r="11" fill={F.kupfer} />
        <Zeiger von={[438, 150]} nach={[262, 176]} />
        <Farbe y={150} farbe={SCHWARZ} name="Schwarz" woher="aus dem Magen" />
      </Folge>
      <Folge ab={1.6}>
        <circle cx="380" cy="410" r="11" fill={F.kupfer} />
        <Zeiger von={[438, 400]} nach={[380, 410]} />
        <Farbe y={400} farbe={DUNKELROT} name="Dunkelrot" woher="aus dem Dickdarm" />
      </Folge>
      <Folge ab={2.8}>
        <circle cx="250" cy="664" r="11" fill={F.kupfer} />
        <Zeiger von={[438, 630]} nach={[250, 664]} />
        <Farbe y={630} farbe={HELLROT} name="Hellrot" woher="vom After" />
      </Folge>
    </Zeichnung>
  );
}
