import { Etikett, F, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Leber von vorn (wie in fettleber.tsx), Mittelpunkt (0, 0), etwa 300 breit. */
const LEBER =
  'M-150 -40 C-150 -92 -60 -96 20 -86 C90 -78 150 -70 150 -44 C150 -18 100 12 40 40 ' +
  'C-20 70 -80 96 -118 82 C-148 68 -150 22 -150 -40 Z';

/** Leber mit zwei einfachen Zysten; das Gewebe drumherum ist gesund. */
export default function Leberzyste() {
  return (
    <Zeichnung titel="Eine große Leber von vorn mit zwei runden, flüssigkeitsgefüllten Zysten; das Lebergewebe drumherum ist gesund und arbeitet normal">
      <g transform="translate(360 330) scale(2)">
        <path d={LEBER} fill={F.petrol} />
        <path d={LEBER} {...KONTUR} strokeWidth={2} />
        <g className="leberzyste-zyste-form">
          <circle cx="-70" cy="-10" r="34" fill={F.leise} stroke={F.linie} strokeWidth="2" />
          <ellipse cx="-80" cy="-22" rx="10" ry="6" fill={F.creme} opacity="0.55" />
        </g>
        <circle cx="52" cy="-40" r="15" fill={F.leise} stroke={F.linie} strokeWidth="2" />
      </g>

      <Etikett x={360} y={100} anker="middle">
        Leber
      </Etikett>
      <Zeiger von={[120, 560]} nach={[200, 370]} />
      <Etikett x={40} y={596}>
        Zyste
      </Etikett>
      <Unterzeile x={40} y={630}>
        mit Flüssigkeit gefüllt
      </Unterzeile>
      <Zeiger von={[560, 180]} nach={[464, 240]} />
      <Unterzeile x={566} y={176}>
        kleine Zyste
      </Unterzeile>
      <Etikett x={680} y={596} anker="end">
        Leber arbeitet
      </Etikett>
      <Unterzeile x={680} y={630} anker="end">
        ganz normal
      </Unterzeile>
    </Zeichnung>
  );
}
