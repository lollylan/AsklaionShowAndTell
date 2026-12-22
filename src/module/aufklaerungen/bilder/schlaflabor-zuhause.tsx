import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Mensch von vorn mit dem Messgerät für zu Hause: Nasenbrille, Gerät am Brustgurt, Bauchgurt, Fingerclip. */
export default function SchlaflaborZuhause() {
  const haut = { fill: F.petrolDunkel, stroke: F.linie, strokeWidth: 4, strokeLinejoin: 'round' } as const;
  return (
    <Zeichnung titel="Mensch von vorn mit dem Messgerät für die Nacht zu Hause: ein dünner Schlauch an der Nase misst den Atemstrom, ein Gerät am Brustgurt erfasst Lage und Schnarchen, zwei Gurte um Brust und Bauch messen die Atembewegung, ein Clip am Finger misst Sauerstoff und Puls">
      {/* Arme, Rumpf, Hals, Kopf */}
      <path d="M118 300 L92 560" stroke={F.linie} strokeWidth="50" strokeLinecap="round" />
      <path d="M118 300 L92 560" stroke={F.petrolDunkel} strokeWidth="42" strokeLinecap="round" />
      <path d="M362 300 L388 560" stroke={F.linie} strokeWidth="50" strokeLinecap="round" />
      <path d="M362 300 L388 560" stroke={F.petrolDunkel} strokeWidth="42" strokeLinecap="round" />
      <path d="M120 300 Q120 262 166 258 L314 258 Q360 262 360 300 L360 660 L120 660 Z" {...haut} />
      <rect x="214" y="212" width="52" height="50" {...haut} />
      <circle cx="240" cy="150" r="68" {...haut} />
      <path d="M206 140 q12 8 24 0 M250 140 q12 8 24 0" {...KONTUR} stroke={F.leise} />
      <path d="M226 190 q14 8 28 0" {...KONTUR} stroke={F.leise} />

      {/* Nasenbrille */}
      <Folge ab={0.5}>
        <path
          d="M174 150 C184 176 214 172 234 170 M246 170 C266 172 296 176 306 150"
          {...KONTUR}
          stroke={F.kupferHell}
          strokeWidth="5"
        />
        <path d="M234 170 l0 -8 M246 170 l0 -8" {...KONTUR} stroke={F.kupferHell} strokeWidth="5" />
        <path d="M176 160 C182 230 226 246 240 300 M304 160 C298 230 254 246 240 300" {...KONTUR} stroke={F.kupferHell} strokeWidth="3" />
      </Folge>

      {/* Brustgurt mit Gerät */}
      <Folge ab={1.5}>
        <rect x="120" y="316" width="240" height="30" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <rect x="196" y="298" width="88" height="66" rx="12" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <circle className="schlaflabor-zuhause-lampe" cx="218" cy="320" r="8" fill={F.kupferHell} />
        <path d="M236 320 L266 320 M214 344 L266 344" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </Folge>

      {/* Bauchgurt */}
      <Folge ab={2.5}>
        <path d="M240 364 L240 452" stroke={F.leise} strokeWidth="3" />
        <rect x="120" y="452" width="240" height="30" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      </Folge>

      {/* Fingerclip mit Kabel */}
      <Folge ab={3.5}>
        <path d="M392 590 C420 470 340 400 284 346" {...KONTUR} stroke={F.kupferHell} strokeWidth="3" />
        <rect x="372" y="582" width="40" height="46" rx="10" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      <Zeiger von={[462, 142]} nach={[300, 164]} />
      <Etikett x={474} y={140} farbe={F.kupferHell}>
        Nasenbrille
      </Etikett>
      <Unterzeile x={474} y={170}>
        Atemstrom
      </Unterzeile>

      <Zeiger von={[462, 292]} nach={[276, 318]} />
      <Etikett x={474} y={290}>
        Gerät
      </Etikett>
      <Unterzeile x={474} y={320}>
        Lage, Schnarchen
      </Unterzeile>

      <Zeiger von={[462, 442]} nach={[346, 466]} />
      <Etikett x={474} y={440}>
        Zwei Gurte
      </Etikett>
      <Unterzeile x={474} y={470}>
        Atembewegung
      </Unterzeile>

      <Zeiger von={[462, 592]} nach={[404, 604]} />
      <Etikett x={474} y={590} farbe={F.kupferHell}>
        Fingerclip
      </Etikett>
      <Unterzeile x={474} y={620}>
        Sauerstoff, Puls
      </Unterzeile>
    </Zeichnung>
  );
}
