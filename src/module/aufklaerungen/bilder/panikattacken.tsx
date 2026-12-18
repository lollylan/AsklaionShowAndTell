import { Etikett, F, Folge, Zeichnung, Zeiger } from './bausteine';
import { Herz } from './seele-sprunggelenk-teile';
import { KoerperVorn } from './seele-weitere-teile';

/** Körper von vorn mit den Zeichen einer Panikattacke: Herzrasen, Luftnot, Kribbeln, Schwindel, Schwitzen, Zittern. */
export default function Panikattacken() {
  return (
    <Zeichnung titel="Körper von vorn mit den Zeichen einer Panikattacke: links Herzrasen, Luftnot und Kribbeln in den Händen, rechts Schwindel im Kopf, Schwitzen und Zittern; um den Kopf Alarmstrahlen">
      <KoerperVorn />

      {/* Lunge und Herz */}
      <ellipse cx="326" cy="285" rx="30" ry="58" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="394" cy="285" rx="30" ry="58" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <g className="panikattacken-herz-form">
        <g transform="translate(372 300) scale(0.75)">
          <Herz />
        </g>
      </g>

      {/* Alarm um den Kopf */}
      <Folge ab={0.8}>
        <g stroke={F.kupfer} strokeWidth="6" strokeLinecap="round">
          <line x1="290" y1="62" x2="270" y2="46" />
          <line x1="430" y1="62" x2="450" y2="46" />
          <line x1="282" y1="108" x2="256" y2="108" />
          <line x1="438" y1="108" x2="464" y2="108" />
          <line x1="360" y1="40" x2="360" y2="18" />
        </g>
      </Folge>

      {/* links */}
      <Zeiger von={[214, 240]} nach={[364, 290]} />
      <Etikett x={204} y={248} anker="end" farbe={F.kupferHell}>
        Herzrasen
      </Etikett>
      <Zeiger von={[214, 340]} nach={[318, 316]} />
      <Etikett x={204} y={348} anker="end">
        Luftnot
      </Etikett>
      <Zeiger von={[214, 500]} nach={[252, 428]} />
      <Etikett x={204} y={508} anker="end">
        Kribbeln
      </Etikett>

      {/* rechts */}
      <Zeiger von={[500, 160]} nach={[400, 120]} />
      <Etikett x={510} y={168}>
        Schwindel
      </Etikett>
      <Zeiger von={[500, 300]} nach={[436, 300]} />
      <Etikett x={510} y={308}>
        Schwitzen
      </Etikett>
      <Zeiger von={[500, 500]} nach={[468, 428]} />
      <Etikett x={510} y={508}>
        Zittern
      </Etikett>
    </Zeichnung>
  );
}
