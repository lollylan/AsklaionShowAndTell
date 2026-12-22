import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Skoliose durch Verschleiß im Alter: Lendenwirbel von hinten, die Bandscheiben sind auf einer
// Seite niedriger (Keilform), die Wirbel kippen, die Säule biegt sich. An der engen Seite wird
// ein Nerv gedrückt (Kupfer), der Schmerz zieht ins Bein. In Bewegung erscheint zuletzt der Nerv.

// Mitte, Höhe und Kippwinkel der fünf Wirbel
const WIRBEL: [number, number, number][] = [
  [330, 170, -3],
  [346, 256, 4],
  [368, 342, 11],
  [370, 430, 2],
  [352, 514, -8],
];

/** Ecke eines gekippten Wirbels: Versatz (dx, dy) von der Mitte, um den Kippwinkel gedreht. */
function ecke([x, y, w]: [number, number, number], dx: number, dy: number): string {
  const r = (w * Math.PI) / 180;
  return `${(x + dx * Math.cos(r) - dy * Math.sin(r)).toFixed(1)} ${(y + dx * Math.sin(r) + dy * Math.cos(r)).toFixed(1)}`;
}

export default function SkolioseErwachsene() {
  return (
    <Zeichnung titel="Lendenwirbelsäule von hinten im Alter: Die Bandscheiben sind auf einer Seite niedriger geworden, die Wirbel kippen und die Wirbelsäule biegt sich zur Seite. An der engen Seite wird ein Nerv gedrückt, der Schmerz kann ins Bein ziehen.">
      <Etikett x={60} y={70}>
        Skoliose durch Verschleiß
      </Etikett>
      <Unterzeile x={60} y={102}>
        entsteht erst im Alter
      </Unterzeile>

      {/* Bandscheiben als Keile zwischen den Wirbeln */}
      {WIRBEL.slice(0, -1).map((oben, i) => {
        const unten = WIRBEL[i + 1];
        const a = ecke(oben, -58, 28);
        const b = ecke(oben, 58, 28);
        const c = ecke(unten, 58, -28);
        const d = ecke(unten, -58, -28);
        const schief = Math.abs(unten[2] - oben[2]) > 4;
        return (
          <path
            key={oben[1]}
            d={`M${a} L${b} L${c} L${d} Z`}
            fill={schief ? F.kupferHell : F.petrolHell}
            stroke={schief ? F.kupferHell : F.petrolHell}
            strokeWidth="6"
            strokeLinejoin="round"
          />
        );
      })}
      {WIRBEL.map(([x, y, w]) => (
        <g key={y} transform={`rotate(${w} ${x} ${y})`}>
          <rect x={x - 70} y={y - 30} width="140" height="60" rx="14" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <path d={`M${x} ${y - 14} L${x} ${y + 14}`} stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}

      {/* Nerv an der engen Seite, zieht nach unten */}
      <Folge ab={1.6} von={0}>
        <path d="M440 386 C500 400 520 470 512 560 C508 610 500 650 496 690" fill="none" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
        <circle cx="440" cy="386" r="16" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      <Unterzeile x={60} y={300}>
        Bandscheibe
      </Unterzeile>
      <Unterzeile x={60} y={328}>
        einseitig niedriger
      </Unterzeile>
      <Zeiger von={[250, 306]} nach={[300, 302]} />

      <Etikett x={690} y={330} anker="end" farbe={F.kupferHell}>
        Nerv gedrückt
      </Etikett>
      <Zeiger von={[560, 340]} nach={[452, 378]} />

      <Unterzeile x={690} y={600} anker="end" farbe={F.kupferHell}>
        Schmerz zieht
      </Unterzeile>
      <Unterzeile x={690} y={628} anker="end" farbe={F.kupferHell}>
        ins Bein
      </Unterzeile>

      <Etikett x={60} y={640}>
        Muskeln stützen
      </Etikett>
      <Unterzeile x={60} y={672}>
        Training hilft am meisten
      </Unterzeile>
    </Zeichnung>
  );
}
