import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { FussSeite } from './seele-sprunggelenk-teile';

/** Ottawa-Regeln vereinfacht: Druckschmerz an Knöchel oder Fußrand oder keine vier Schritte – dann Röntgen. */
export default function UmknickenRoentgen() {
  return (
    <Zeichnung titel="Fuß von außen mit zwei kupfernen Stellen: Knöchelspitze und Fußaußenrand. Tut Druck dort weh, oder sind keine vier Schritte möglich, wird geröntgt; unten vier Fußabdrücke">
      <Etikett x={360} y={60} anker="middle">
        Röntgen, wenn:
      </Etikett>

      <g transform="translate(200 330)">
        <FussSeite />
      </g>

      <Folge ab={0.6}>
        <circle className="umknicken-roentgen-punkt-form" cx="200" cy="344" r="14" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <circle className="umknicken-roentgen-punkt-form" cx="318" cy="392" r="14" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <Zeiger von={[456, 244]} nach={[214, 340]} />
        <Zeiger von={[456, 262]} nach={[330, 384]} />
        <Etikett x={466} y={250} farbe={F.kupferHell}>
          Druck tut weh
        </Etikett>
        <Unterzeile x={466} y={282}>
          Knöchel oder Fußrand
        </Unterzeile>
      </Folge>

      <Folge ab={2}>
        <Unterzeile x={360} y={480} anker="middle">
          oder
        </Unterzeile>
      </Folge>

      {[0, 1, 2, 3].map((i) => (
        <Folge key={i} ab={2.6 + i * 0.5}>
          <g transform={`translate(${170 + i * 125} ${i % 2 ? 560 : 590}) rotate(90)`}>
            <ellipse cx="0" cy="0" rx="16" ry="34" fill={F.leise} />
            <ellipse cx="0" cy="-48" rx="13" ry="10" fill={F.leise} />
          </g>
        </Folge>
      ))}
      <Folge ab={4.8}>
        <Etikett x={360} y={670} anker="middle" farbe={F.kupferHell}>
          keine 4 Schritte möglich
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
