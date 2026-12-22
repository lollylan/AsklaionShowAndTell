import { Etikett, F, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Hühnerauge und Dornwarze von oben im Vergleich: links die glatte Hornplatte mit glasigem Kern,
// rechts die raue Warze ohne Kern, dafür mit dunklen Pünktchen.

const Y = 280;
const XA = 195;
const XB = 525;

/** Unregelmäßige, weich gerundete Form um (cx, cy). */
function form(cx: number, cy: number, radius: (w: number) => number, schritte = 48): string {
  const p = Array.from({ length: schritte }, (_, i) => {
    const w = (i / schritte) * Math.PI * 2;
    const r = radius(w);
    return [cx + Math.cos(w) * r, cy + Math.sin(w) * r];
  });
  const mitte = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mitte(p[schritte - 1], p[0]);
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < schritte; i++) {
    const m = mitte(p[i], p[(i + 1) % schritte]);
    d += ` Q${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

const PUNKTE: [number, number][] = [
  [-34, -20], [-6, -38], [26, -24], [40, 8], [10, 4], [-22, 16], [-44, 34], [8, 40], [34, 38],
];

export default function HuehneraugeVergleich() {
  return (
    <Zeichnung titel="Vergleich von oben. Links ein Hühnerauge: eine runde, glatte Hornplatte mit einem glasigen Kern in der Mitte, genau an einer Druckstelle. Rechts eine Dornwarze: rau, ohne Kern, mit kleinen dunklen Pünktchen; sie kommt von Viren und ist ansteckend.">
      {/* Hautflächen */}
      {[XA, XB].map((x) => (
        <rect key={x} x={x - 145} y={Y - 145} width="290" height="290" rx="24" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      ))}

      {/* Hühnerauge */}
      <circle cx={XA} cy={Y} r="96" fill={F.kupferHell} fillOpacity="0.55" />
      <circle cx={XA} cy={Y} r="72" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      <circle cx={XA} cy={Y} r="26" fill={F.creme} stroke={F.kupfer} strokeWidth="6" />

      {/* Dornwarze */}
      <path d={form(XB, Y, (w) => 80 + 7 * Math.sin(7 * w) + 5 * Math.cos(11 * w))} fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
      <g fill={F.tief}>
        {PUNKTE.map(([dx, dy]) => (
          <circle key={`${dx}-${dy}`} cx={XB + dx} cy={Y + dy} r="6" />
        ))}
      </g>

      <Etikett x={XA} y={86} anker="middle" farbe={F.kupferHell}>
        Hühnerauge
      </Etikett>
      <Etikett x={XB} y={86} anker="middle">
        Dornwarze
      </Etikett>

      <Etikett x={XA} y={490} anker="middle">
        glasiger Kern
      </Etikett>
      <Zeiger von={[XA, 464]} nach={[XA, Y + 10]} />
      <Unterzeile x={XA} y={522} anker="middle">
        glatt, an der Druckstelle
      </Unterzeile>

      <Etikett x={XB} y={490} anker="middle">
        dunkle Pünktchen
      </Etikett>
      <Zeiger von={[XB, 464]} nach={[XB + 8, Y + 40]} />
      <Unterzeile x={XB} y={522} anker="middle">
        rau, von Viren, ansteckend
      </Unterzeile>

      <Etikett x={360} y={626} anker="middle">
        Beide tun beim Gehen weh
      </Etikett>
      <Unterzeile x={360} y={658} anker="middle">
        die Behandlung ist verschieden – im Zweifel zeigen
      </Unterzeile>
    </Zeichnung>
  );
}
