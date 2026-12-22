import { Etikett, F, Unterzeile, Zeichnung, Zeiger } from './bausteine';

const ZAHN_X = [132, 198, 264, 330, 396, 462, 528];

/** Eine Zahnreihe aus sieben Zähnen; `oben` rundet die Wurzelseite nach oben. */
function Reihe({ y }: { y: number }) {
  return (
    <g fill={F.creme} stroke={F.linie} strokeWidth="3">
      {ZAHN_X.map((x) => (
        <rect key={x} x={x} y={y} width="60" height="66" rx="14" />
      ))}
    </g>
  );
}

/** Oben reibt Zahn auf Zahn, unten liegt die Schiene dazwischen und fängt den Druck ab. */
export default function KieferschmerzKnirschenSchiene() {
  return (
    <Zeichnung titel="Zwei Zahnreihen im Vergleich. Oben ohne Schiene: Die Zähne reiben direkt aufeinander und nutzen sich ab. Unten mit Schiene: Eine Kunststoffschiene liegt über der oberen Zahnreihe und schützt die Zähne">
      <Etikett x={60} y={76}>
        Ohne Schiene
      </Etikett>
      <Unterzeile x={60} y={108}>
        Zahn reibt auf Zahn
      </Unterzeile>
      <Reihe y={136} />
      <g className="kieferschmerz-knirschen-schiene-reiben">
        <Reihe y={206} />
      </g>
      {/* Reibefläche */}
      <path
        d="M120 204 l24 -7 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -14 l24 14 l24 -7"
        fill="none"
        stroke={F.kupfer}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Zeiger von={[640, 110]} nach={[606, 196]} />
      <Etikett x={700} y={96} anker="end" farbe={F.kupferHell}>
        Abrieb
      </Etikett>

      <path d="M60 326 L660 326" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={60} y={390}>
        Mit Schiene
      </Etikett>
      <Unterzeile x={60} y={422}>
        in der Nacht getragen
      </Unterzeile>
      <Reihe y={450} />
      <Reihe y={548} />
      {/* Schiene über der oberen Zahnreihe */}
      <path
        d="M116 478 L116 524 Q116 544 136 544 L584 544 Q604 544 604 524 L604 478 L590 478 L590 512 L130 512 L130 478 Z"
        fill={F.petrolHell}
        stroke={F.linie}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <Zeiger von={[640, 426]} nach={[598, 528]} />
      <Etikett x={700} y={412} anker="end">
        Zahnschiene
      </Etikett>

      <Unterzeile x={360} y={664} anker="middle">
        schützt die Zähne, das Pressen bleibt
      </Unterzeile>
    </Zeichnung>
  );
}
