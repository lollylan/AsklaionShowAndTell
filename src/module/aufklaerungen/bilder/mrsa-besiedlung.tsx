import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Hautschnitt } from './haut-infekte-teile';
import { Haken, Traube } from './infekte-darm-keime-teile';

// Links Besiedlung: Die Keime sitzen auf der unverletzten Haut. Rechts Infektion: Über eine Wunde
// dringen sie ein, das Gewebe entzündet sich.

const Y = 250;
const H = 230;

export default function MrsaBesiedlung() {
  return (
    <Zeichnung titel="Links Besiedlung: Die Keime sitzen auf der unverletzten Haut, die Person ist nicht krank. Rechts Infektion: Über eine Wunde dringen die Keime in die Haut ein, es kommt zu Rötung, Eiter und Fieber.">
      <Etikett x={190} y={90} anker="middle">
        Besiedelt
      </Etikett>
      <Unterzeile x={190} y={122} anker="middle">
        Keim sitzt auf der Haut
      </Unterzeile>
      <Etikett x={530} y={90} anker="middle" farbe={F.kupferHell}>
        Infektion
      </Etikett>
      <Unterzeile x={530} y={122} anker="middle">
        Keim dringt ein
      </Unterzeile>

      {/* Links: heile Haut */}
      <Hautschnitt x={50} y={Y} b={280} h={H} />
      <Traube x={120} y={Y - 24} />
      <Traube x={200} y={Y - 22} s={0.85} />
      <Traube x={268} y={Y - 24} s={0.9} />
      <rect x="50" y={Y} width="280" height={H} fill="none" stroke={F.linie} strokeWidth="4" rx="2" />

      {/* Rechts: Wunde */}
      <Hautschnitt x={390} y={Y} b={280} h={H} />
      <ellipse className="mrsa-besiedlung-rot-form" cx="530" cy={Y + 78} rx="96" ry="72" fill={F.kupfer} opacity="0.75" />
      <path d={`M494 ${Y - 3} L530 ${Y + 86} L566 ${Y - 3} Z`} fill={F.tief} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M494 ${Y - 3} L566 ${Y - 3}`} stroke={F.tief} strokeWidth="6" />
      <Traube x={440} y={Y - 24} s={0.9} />
      <Folge ab={0.8} von={0}>
        <Traube x={530} y={Y + 22} s={0.8} />
      </Folge>
      <Folge ab={1.6} von={0}>
        <Traube x={492} y={Y + 96} s={0.8} />
        <Traube x={572} y={Y + 92} s={0.75} />
      </Folge>
      <Folge ab={2.4} von={0}>
        <Traube x={530} y={Y + 132} s={0.8} />
      </Folge>
      <rect x="390" y={Y} width="280" height={H} fill="none" stroke={F.linie} strokeWidth="4" rx="2" />
      <Unterzeile x={530} y={Y - 52} anker="middle">
        Wunde
      </Unterzeile>

      <Haken x={84} y={560} />
      <Etikett x={120} y={568}>
        nicht krank
      </Etikett>
      <Unterzeile x={120} y={600}>
        keine Beschwerden
      </Unterzeile>
      <Etikett x={530} y={568} anker="middle" farbe={F.kupferHell}>
        Rötung, Eiter, Fieber
      </Etikett>
      <Unterzeile x={530} y={600} anker="middle">
        muss behandelt werden
      </Unterzeile>
    </Zeichnung>
  );
}
