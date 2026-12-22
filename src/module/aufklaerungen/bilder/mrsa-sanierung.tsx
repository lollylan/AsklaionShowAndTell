import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Tube } from './haut-infekte-teile';
import { Flasche } from './haut-flecken-teile';
import { Glas } from './infekte-darm-keime-teile';

// Die drei Bausteine der Sanierung (Nasensalbe, Spülen und Gurgeln, Waschen mit Haaren) und
// darunter die Dauer als Tagesleiste: fünf feste Tage, zwei weitere möglich.

const SPALTEN = [130, 360, 590];
const Y = 230;

export default function MrsaSanierung() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Die Sanierung bei MRSA: dreimal täglich antibiotische Nasensalbe in beide Nasenlöcher, dreimal täglich mit keimtötender Lösung spülen und gurgeln, einmal täglich den ganzen Körper samt Haaren mit keimtötender Waschlotion waschen. Das Ganze fünf bis sieben Tage lang." spiegelbar>
      <Etikett x={360} y={70} anker="middle">
        Drei Dinge, jeden Tag
      </Etikett>

      {/* Nase von vorn mit Salbe */}
      <path d={`M${a - 14} ${Y - 80} C${a - 18} ${Y - 20} ${a - 56} ${Y + 6} ${a - 50} ${Y + 34} C${a - 44} ${Y + 58} ${a - 16} ${Y + 44} ${a} ${Y + 54} C${a + 16} ${Y + 44} ${a + 44} ${Y + 58} ${a + 50} ${Y + 34} C${a + 56} ${Y + 6} ${a + 18} ${Y - 20} ${a + 14} ${Y - 80}`} {...KONTUR} fill={F.petrolHell} />
      <ellipse cx={a - 22} cy={Y + 34} rx="13" ry="8" fill={F.tief} />
      <ellipse cx={a + 22} cy={Y + 34} rx="13" ry="8" fill={F.tief} />
      <circle cx={a - 22} cy={Y + 34} r="6" fill={F.creme} />
      <circle cx={a + 22} cy={Y + 34} r="6" fill={F.creme} />
      <g transform={`translate(${a + 16} ${Y + 94}) scale(0.62) rotate(180)`}>
        <Tube />
      </g>

      <g transform={`translate(${b} ${Y})`}>
        <Glas />
      </g>
      <path d={`M${b + 56} ${Y - 40} q14 14 0 28 q-14 14 0 28`} fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />

      <g transform={`translate(${c} ${Y - 6}) scale(0.86)`}>
        <Flasche />
      </g>
      <g fill={F.creme} stroke={F.leise} strokeWidth="2">
        <circle cx={c + 62} cy={Y + 40} r="12" />
        <circle cx={c + 82} cy={Y + 14} r="8" />
        <circle cx={c - 66} cy={Y + 48} r="9" />
      </g>

      <Etikett x={a} y={Y + 150} anker="middle" farbe={F.kupferHell}>
        Nasensalbe
      </Etikett>
      <Unterzeile x={a} y={Y + 180} anker="middle">
        3-mal täglich
      </Unterzeile>
      <Etikett x={b} y={Y + 150} anker="middle">
        Gurgeln
      </Etikett>
      <Unterzeile x={b} y={Y + 180} anker="middle">
        3-mal täglich
      </Unterzeile>
      <Etikett x={c} y={Y + 150} anker="middle">
        Körper waschen
      </Etikett>
      <Unterzeile x={c} y={Y + 180} anker="middle">
        täglich, mit Haaren
      </Unterzeile>

      {/* Tagesleiste */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 101 + i * 74;
        const fest = i < 5;
        return (
          <Folge key={i} ab={0.6 + i * 0.45}>
            <rect x={x} y="510" width="62" height="62" rx="12" fill={fest ? F.kupfer : F.petrolDunkel} stroke={fest ? F.linie : F.kupferHell} strokeWidth="3" strokeDasharray={fest ? undefined : '7 7'} />
            <text className="zeichnung__aufrecht" x={x + 31} y="551" textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
          </Folge>
        );
      })}
      <Etikett x={360} y={626} anker="middle">
        5 bis 7 Tage
      </Etikett>
      <Unterzeile x={360} y={656} anker="middle">
        nicht vorzeitig abbrechen
      </Unterzeile>
    </Zeichnung>
  );
}
