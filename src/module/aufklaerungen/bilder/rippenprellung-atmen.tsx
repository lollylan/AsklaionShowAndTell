import { Etikett, F, Fluss, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Flach atmen gegen tief atmen: Links bleibt der untere Teil der Lunge schlecht belüftet (Kupfer),
// dort kann sich eine Lungenentzündung festsetzen. Rechts füllt tiefes Atmen die ganze Lunge.
// In Bewegung hebt und senkt sich die linke Lunge kaum, die rechte deutlich, und Luft strömt ein.

function Lunge({ x, flach = false }: { x: number; flach?: boolean }) {
  const links = `M${x - 14} 200 C${x - 90} 180 ${x - 130} 290 ${x - 132} 410 C${x - 132} 460 ${x - 40} 466 ${x - 14} 436 Z`;
  const rechts = `M${x + 14} 200 C${x + 90} 180 ${x + 130} 290 ${x + 132} 410 C${x + 132} 460 ${x + 40} 466 ${x + 14} 436 Z`;
  const clip = `rippenprellung-atmen-${flach ? 'flach' : 'tief'}`;
  return (
    <g className={flach ? 'rippenprellung-atmen-flach-form' : 'rippenprellung-atmen-tief-form'}>
      <defs>
        <clipPath id={clip}>
          <path d={links} />
          <path d={rechts} />
        </clipPath>
      </defs>
      <path d={links} fill={F.petrolHell} />
      <path d={rechts} fill={F.petrolHell} />
      {flach && <rect x={x - 140} y="350" width="280" height="130" fill={F.kupfer} clipPath={`url(#${clip})`} />}
      <path d={links} fill="none" stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={rechts} fill="none" stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Luftröhre */}
      <path d={`M${x} 130 L${x} 220 M${x} 220 L${x - 40} 262 M${x} 220 L${x + 40} 262`} fill="none" stroke={F.linie} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export default function RippenprellungAtmen() {
  return (
    <Zeichnung titel="Zwei Lungen im Vergleich. Links: Wer vor Schmerz nur flach atmet, belüftet den unteren Teil der Lunge schlecht, dort droht eine Lungenentzündung. Rechts: Tiefes Atmen füllt die ganze Lunge.">
      <Etikett x={185} y={70} anker="middle" farbe={F.kupferHell}>
        Flach atmen
      </Etikett>
      <Etikett x={535} y={70} anker="middle">
        Tief atmen
      </Etikett>

      <Lunge x={185} flach />
      <Lunge x={535} />

      <Pfeil d="M535 84 L535 118" farbe={F.linie} breite={5} />
      <Fluss d="M535 100 L535 220 L495 262 L470 330" farbe={F.creme} dauer={1.6} />
      <Fluss d="M535 220 L575 262 L600 330" farbe={F.creme} dauer={1.6} />

      <Unterzeile x={185} y={506} anker="middle" farbe={F.kupferHell}>
        unten kommt kaum Luft an
      </Unterzeile>
      <Unterzeile x={535} y={506} anker="middle">
        die ganze Lunge füllt sich
      </Unterzeile>

      <path d="M60 546 L660 546" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={360} y={602} anker="middle">
        Etwa einmal pro Stunde
      </Etikett>
      <Unterzeile x={360} y={636} anker="middle">
        mehrmals tief einatmen und abhusten
      </Unterzeile>
      <Unterzeile x={360} y={668} anker="middle">
        dabei ein Kissen gegen die Stelle drücken
      </Unterzeile>
    </Zeichnung>
  );
}
