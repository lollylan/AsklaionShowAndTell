import { Etikett, F, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

/** Zackige Hirnstromkurve von x0 bis x1. */
function hirnstrom(x0: number, x1: number, y: number) {
  const hoehen = [-10, 8, -16, 12, -6, 14, -18, 6, -12, 10, -8, 16, -14, 6];
  let d = `M${x0} ${y}`;
  const schritt = (x1 - x0) / (hoehen.length * 2);
  hoehen.forEach((h, i) => {
    d += ` L${(x0 + schritt * (i * 2 + 1)).toFixed(1)} ${y + h} L${(x0 + schritt * (i * 2 + 2)).toFixed(1)} ${y}`;
  });
  return d;
}

function atmung(x0: number, y: number, anzahl: number) {
  let d = `M${x0} ${y}`;
  for (let i = 0; i < anzahl; i++) d += ' q11 -30 22 0 q11 30 22 0';
  return d;
}

/** Schlafender im Bett mit Messfühlern am Kopf, Kamera an der Wand; darunter die drei Kurven der Nacht. */
export default function SchlaflaborNacht() {
  return (
    <Zeichnung titel="Oben ein schlafender Mensch im Bett. Von Messfühlern an Kopf und Kinn führen Kabel zu einem Kästchen an der Wand, eine Kamera schaut auf das Bett. Unten ein Bildschirm mit drei Kurven: Hirnströme für die Schlaftiefe, Atmung und Sauerstoff im Blut">
      {/* Kästchen an der Wand und Kabel */}
      <rect x="60" y="150" width="70" height="50" rx="8" {...KONTUR} fill={F.petrol} />
      <g fill="none" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round">
        <path d="M130 170 C150 170 150 200 152 222" />
        <path d="M130 178 C160 180 170 200 176 214" />
        <path d="M130 186 C170 192 190 210 198 232" />
        <path d="M130 194 C150 230 170 270 198 274" />
      </g>

      {/* Bett */}
      <path d="M50 346 L670 346 M60 346 L60 250 M660 346 L660 300 M70 346 L70 370 M650 346 L650 370" {...KONTUR} />
      <rect x="62" y="306" width="596" height="40" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <rect x="84" y="276" width="140" height="32" rx="16" fill={F.linie} />
      <circle cx="176" cy="246" r="38" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <path d="M178 244 q10 7 20 0" {...KONTUR} stroke={F.leise} />
      <path d="M208 306 C226 232 330 226 430 252 C530 276 610 282 640 306 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* Messfühler */}
      <g fill={F.kupfer} stroke={F.linie} strokeWidth="2">
        <circle cx="152" cy="222" r="7" />
        <circle cx="176" cy="214" r="7" />
        <circle cx="198" cy="232" r="7" />
        <circle cx="198" cy="274" r="7" />
      </g>

      {/* Kamera */}
      <rect x="566" y="94" width="76" height="44" rx="8" {...KONTUR} fill={F.petrol} />
      <path d="M566 106 L540 94 L540 138 L566 126 Z" {...KONTUR} fill={F.petrolDunkel} />
      <path d="M534 126 L440 220" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Zeiger von={[250, 132]} nach={[178, 208]} />
      <Etikett x={190} y={90}>
        Messfühler
      </Etikett>
      <Unterzeile x={190} y={120}>
        an Kopf und Kinn
      </Unterzeile>
      <Etikett x={642} y={174} anker="end">
        Kamera
      </Etikett>

      {/* Bildschirm mit den Kurven */}
      <rect x="50" y="410" width="620" height="270" rx="20" fill={F.tief} stroke={F.leise} strokeWidth="2" />
      <Etikett x={76} y={468}>
        Schlaftiefe
      </Etikett>
      <Wachsen d={hirnstrom(270, 640, 460)} breite={4} dauer={3} ab={0.4} />
      <Etikett x={76} y={556}>
        Atmung
      </Etikett>
      <Wachsen d={atmung(270, 548, 8)} breite={4} dauer={3} ab={1} />
      <Etikett x={76} y={644} farbe={F.kupferHell}>
        Sauerstoff
      </Etikett>
      <Wachsen d="M270 626 L420 626 C450 626 460 652 490 652 C520 652 530 626 560 626 L640 626" farbe={F.kupferHell} breite={4} dauer={3} ab={1.6} />
    </Zeichnung>
  );
}
