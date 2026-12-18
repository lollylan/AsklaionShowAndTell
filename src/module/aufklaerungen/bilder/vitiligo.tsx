import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { KoerperVorn } from './seele-weitere-teile';

/** Weiße Flecken in Paaren: Gesicht, Hände, Ellenbogen, Knie, Füße – je Gruppe cx, cy, rx, ry. */
const PAARE: [number, number, number, number][][] = [
  [
    [342, 98, 13, 10],
    [380, 96, 12, 11],
    [360, 130, 16, 9],
  ],
  [
    [254, 414, 19, 17],
    [466, 414, 19, 17],
  ],
  [
    [272, 312, 13, 15],
    [448, 312, 13, 15],
  ],
  [
    [323, 548, 20, 24],
    [397, 548, 20, 24],
  ],
  [
    [318, 658, 16, 12],
    [402, 658, 16, 12],
  ],
];

/** Körper von vorn mit scharf begrenzten weißen Flecken, oft auf beiden Seiten gleich. */
export default function Vitiligo() {
  return (
    <Zeichnung titel="Körper von vorn mit milchig weißen, scharf begrenzten Flecken: um Augen und Mund, an beiden Händen, Ellenbogen, Knien und Füßen, auf beiden Körperseiten etwa gleich verteilt">
      <KoerperVorn />
      {PAARE.map((paar, i) => (
        <Folge key={i} ab={0.4 + i * 0.6}>
          {paar.map(([cx, cy, rx, ry]) => (
            <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} fill={F.creme} opacity="0.92" />
          ))}
        </Folge>
      ))}

      <Etikett x={40} y={92}>
        Gesicht
      </Etikett>
      <Unterzeile x={40} y={122}>
        um Augen, Mund
      </Unterzeile>
      <Zeiger von={[176, 84]} nach={[328, 98]} />

      <Etikett x={40} y={420}>
        Hände
      </Etikett>
      <Zeiger von={[166, 412]} nach={[234, 414]} />

      <Etikett x={40} y={556}>
        Knie
      </Etikett>
      <Zeiger von={[136, 548]} nach={[302, 548]} />

      <Etikett x={500} y={296}>
        milchig weiß
      </Etikett>
      <Unterzeile x={500} y={326}>
        scharf begrenzt
      </Unterzeile>
      <Zeiger von={[492, 290]} nach={[462, 308]} />

      <Etikett x={500} y={500}>
        oft beidseits
      </Etikett>
      <Unterzeile x={500} y={530}>
        nicht ansteckend
      </Unterzeile>
    </Zeichnung>
  );
}
