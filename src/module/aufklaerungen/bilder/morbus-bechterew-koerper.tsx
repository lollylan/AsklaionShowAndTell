import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Koerper } from './polymyalgia-rheumatica';

// Körper von vorn mit den Stellen, an denen sich Morbus Bechterew außer am Rücken zeigen kann:
// Auge, Wirbelsäule und Kreuz, Darm, Haut, Ferse. In Bewegung erscheinen die Punkte nacheinander.

const S = 0.86;
const OX = 145;
const OY = 40;
/** Punkt im Körper (Koordinaten der Figur) auf die Zeichenfläche umgerechnet. */
const p = (x: number, y: number): [number, number] => [OX + x * S, OY + y * S];

const AUGE = p(268, 112);
const KREUZ = p(250, 415);
const DARM = p(250, 350);
const HAUT = p(352, 345);
const FERSE = p(200, 668);

function Punkt({ ort, ab, r = 13 }: { ort: [number, number]; ab: number; r?: number }) {
  return (
    <Folge ab={ab} von={0}>
      <circle cx={ort[0]} cy={ort[1]} r={r + 9} fill={F.kupfer} opacity="0.35" />
      <circle cx={ort[0]} cy={ort[1]} r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
    </Folge>
  );
}

export default function MorbusBechterewKoerper() {
  return (
    <Zeichnung titel="Ein Körper von vorn mit markierten Stellen: das Auge, die Wirbelsäule mit dem Kreuz, der Darm, die Haut und die Ferse. Dort kann sich Morbus Bechterew ebenfalls zeigen.">
      <g transform={`translate(${OX} ${OY}) scale(${S})`}>
        <Koerper
          praefix="morbus-bechterew-koerper"
          rumpf={<path d="M250 200 L250 440" stroke={F.kupferHell} strokeWidth="16" strokeLinecap="round" strokeDasharray="20 10" />}
        />
      </g>

      <Punkt ort={AUGE} ab={0.6} r={9} />
      <Punkt ort={KREUZ} ab={1.4} />
      <Punkt ort={DARM} ab={2.2} />
      <Punkt ort={HAUT} ab={3} />
      <Punkt ort={FERSE} ab={3.8} />

      <Etikett x={470} y={110} farbe={F.kupferHell}>
        Auge
      </Etikett>
      <Unterzeile x={470} y={140}>
        rot, schmerzhaft
      </Unterzeile>
      <Zeiger von={[462, 104]} nach={[AUGE[0] + 14, AUGE[1]]} />

      <Etikett x={40} y={250}>
        Wirbelsäule
      </Etikett>
      <Unterzeile x={40} y={280}>
        und Kreuz
      </Unterzeile>
      <Zeiger von={[214, 244]} nach={[KREUZ[0] - 6, 300]} />

      <Etikett x={40} y={420}>
        Darm
      </Etikett>
      <Unterzeile x={40} y={450}>
        Entzündung
      </Unterzeile>
      <Zeiger von={[124, 412]} nach={[DARM[0] - 16, DARM[1]]} />

      <Etikett x={530} y={330}>
        Haut
      </Etikett>
      <Unterzeile x={530} y={360}>
        Schuppenflechte
      </Unterzeile>
      <Zeiger von={[522, 324]} nach={[HAUT[0] + 16, HAUT[1]]} />

      <Etikett x={40} y={600}>
        Ferse
      </Etikett>
      <Unterzeile x={40} y={630}>
        Sehnenansatz
      </Unterzeile>
      <Zeiger von={[124, 594]} nach={[FERSE[0] - 16, FERSE[1] - 4]} />
    </Zeichnung>
  );
}
