import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Rumpf, Sonne } from './haut-flecken-teile';
import { Tropfen } from './haut-infekte-teile';

/** Flecken im Rumpf (Koordinaten des Rumpfs): x, y, r. */
const FLECKEN: [number, number, number][] = [
  [-50, -82, 16],
  [-24, -64, 12],
  [50, -88, 18],
  [-98, -80, 13],
  [84, -44, 15],
  [-74, -20, 17],
  [8, 10, 13],
  [70, 26, 18],
  [-66, 26, 14],
  [42, 56, 16],
  [-38, 62, 13],
  [-10, 100, 15],
];

function Flecken({ deckkraft }: { deckkraft: number }) {
  return (
    <g>
      {FLECKEN.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={F.creme} opacity={deckkraft} />
      ))}
    </g>
  );
}

/** Winter und Sommer im Vergleich: Im Sommer bräunt die Haut, die Flecken bleiben hell; Wärme und Schweiß lassen den Pilz wachsen. */
export default function KleiepilzSommer() {
  return (
    <Zeichnung titel="Zwei Oberkörper nebeneinander. Links im Winter: die Flecken sind kaum zu sehen. Rechts im Sommer bei Sonne und Schweiß: die Haut drumherum ist gebräunt, die Flecken bleiben hell und fallen deutlich auf">
      <Etikett x={185} y={100} anker="middle">
        Winter
      </Etikett>
      <g transform="translate(185 420) scale(0.78)">
        <Rumpf id="kleiepilz-sommer-links">
          <Flecken deckkraft={0.14} />
        </Rumpf>
      </g>
      <Unterzeile x={185} y={640} anker="middle">
        kaum zu sehen
      </Unterzeile>

      <Etikett x={535} y={100} anker="middle">
        Sommer
      </Etikett>
      <Folge ab={0.4}>
        <g transform="translate(655 200)">
          <Sonne r={26} />
        </g>
      </Folge>
      <g transform="translate(535 420) scale(0.78)">
        <Rumpf id="kleiepilz-sommer-rechts" haut={F.petrolDunkel}>
          <rect className="kleiepilz-sommer-braeune" x="-160" y="-140" width="320" height="350" fill={F.petrol} opacity="0" />
          <Flecken deckkraft={0.78} />
        </Rumpf>
      </g>
      <Folge ab={2.6}>
        <Tropfen x={470} y={330} r={8} />
        <Tropfen x={600} y={360} r={9} />
        <Tropfen x={512} y={470} r={8} />
        <Tropfen x={590} y={500} r={7} />
      </Folge>
      <Unterzeile x={535} y={640} anker="middle" farbe={F.kupferHell}>
        Flecken bleiben hell
      </Unterzeile>
    </Zeichnung>
  );
}
