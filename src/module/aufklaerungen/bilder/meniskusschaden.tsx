import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Das Knie von vorn (links) und der Blick von oben auf die beiden Menisken (rechts).
// In beiden Ansichten liegt der Innenmeniskus rechts; dort sitzt der Riss.

/** Ein Meniskus von oben: offener Ring um (cx, cy), die Öffnung zeigt zur Kniemitte. */
export function MeniskusVonOben({ cx, cy, r, innen, farbe = F.petrolHell }: { cx: number; cy: number; r: number; innen: boolean; farbe?: string }) {
  const s = innen ? -1 : 1;
  const d = `M${cx + s * r * 0.62} ${cy - r * 0.78} A${r} ${r} 0 1 ${innen ? 1 : 0} ${cx + s * r * 0.62} ${cy + r * 0.78}`;
  return (
    <g>
      <path d={d} fill="none" stroke={F.linie} strokeWidth="38" strokeLinecap="round" />
      <path d={d} fill="none" stroke={farbe} strokeWidth="30" strokeLinecap="round" />
    </g>
  );
}

export default function Meniskusschaden() {
  return (
    <Zeichnung titel="Links das Knie von vorn: zwischen Oberschenkel und Schienbein liegen außen und innen die Menisken als keilförmige Scheiben. Rechts der Blick von oben auf das Schienbein: zwei halbmondförmige Menisken, im inneren ein Riss">
      <Unterzeile x={190} y={70} anker="middle">
        Blick von vorn
      </Unterzeile>
      {/* Wadenbein */}
      <path d="M92 440 Q78 450 86 480 L100 650 L122 650 L118 470 Q114 440 92 440 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Oberschenkelknochen mit zwei Rollen */}
      <path
        d="M150 96 L150 240 Q100 280 100 326 Q100 368 146 368 Q182 368 190 340 Q198 368 234 368 Q280 368 280 326 Q280 280 230 240 L230 96"
        fill={F.creme}
        stroke={F.linie}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Schienbein */}
      <path d="M100 404 L280 404 Q284 446 240 486 L234 650 L146 650 L140 486 Q96 446 100 404 Z" fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Menisken als Keile im Gelenkspalt */}
      <path d="M92 372 L150 386 L92 400 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M288 372 L230 386 L288 400 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <Etikett x={322} y={500}>
        Meniskus
      </Etikett>
      <Zeiger von={[330, 474]} nach={[280, 390]} />

      <Folge ab={0.8}>
        <Unterzeile x={530} y={110} anker="middle">
          von oben
        </Unterzeile>
        {/* Schienbeinkopf von oben */}
        <path
          d="M372 300 C372 220 440 196 470 196 Q530 214 590 196 C630 196 692 226 692 304 C692 380 640 410 590 410 Q530 396 470 410 C420 410 372 380 372 300 Z"
          fill={F.creme}
          stroke={F.linie}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <MeniskusVonOben cx={452} cy={303} r={56} innen={false} />
        <MeniskusVonOben cx={612} cy={303} r={60} innen />
        <Unterzeile x={452} y={170} anker="middle">
          außen
        </Unterzeile>
        <Unterzeile x={612} y={170} anker="middle">
          innen
        </Unterzeile>
      </Folge>

      {/* der Riss im hinteren Teil des Innenmeniskus */}
      <Wachsen d="M618 352 Q640 358 668 332" farbe={F.kupfer} breite={7} ab={1.8} dauer={1.2} />
      <Folge ab={2.6}>
        <Etikett x={530} y={560} anker="middle" farbe={F.kupferHell}>
          Riss
        </Etikett>
        <Zeiger von={[566, 540]} nach={[640, 364]} />
        <Unterzeile x={530} y={600} anker="middle">
          durch Unfall oder Verschleiß
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
