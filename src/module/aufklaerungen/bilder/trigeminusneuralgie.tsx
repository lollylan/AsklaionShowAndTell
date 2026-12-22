import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Blitz, Gesicht } from './nerven-teile';

/** Gesicht von vorn mit den drei Ästen des Trigeminus; Wangen- und Unterkiefer-Ast sind am häufigsten betroffen. */
export default function Trigeminusneuralgie() {
  return (
    <Zeichnung titel="Gesicht von vorn. Vom Trigeminus, dem Gefühlsnerv des Gesichts, vor dem Ohr ziehen drei Äste zur Stirn, zur Wange und zum Unterkiefer. Der blitzartige Schmerz sitzt meist im Bereich von Wange und Unterkiefer, immer nur auf einer Seite">
      <g transform="translate(262 352) scale(1.12)">
        <Gesicht>
          <Folge ab={0.8}>
            <ellipse cx="84" cy="30" rx="62" ry="46" fill={F.kupfer} opacity="0.45" />
            <ellipse cx="66" cy="136" rx="60" ry="42" fill={F.kupfer} opacity="0.45" />
          </Folge>
          {/* Nervenknoten vor dem Ohr und die drei Äste */}
          <path d="M142 -12 Q126 -120 56 -150" fill="none" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
          <path d="M142 -12 Q100 20 44 30" fill="none" stroke={F.kupferHell} strokeWidth="8" strokeLinecap="round" />
          <path d="M142 -12 Q138 110 46 150" fill="none" stroke={F.kupferHell} strokeWidth="8" strokeLinecap="round" />
          <circle cx="142" cy="-12" r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
          <Folge ab={1.6}>
            <g transform="translate(92 42) scale(1.1)">
              <Blitz />
            </g>
          </Folge>
        </Gesicht>
      </g>

      <Etikett x={30} y={56}>
        Trigeminus
      </Etikett>
      <Unterzeile x={30} y={88}>
        drei Äste
      </Unterzeile>

      <Unterzeile x={696} y={150} anker="end">
        Stirn und Auge
      </Unterzeile>
      <Zeiger von={[560, 158]} nach={[352, 196]} />

      <Etikett x={696} y={356} anker="end" farbe={F.kupferHell}>
        Wange
      </Etikett>
      <Unterzeile x={696} y={388} anker="end">
        Oberkiefer
      </Unterzeile>
      <Zeiger von={[590, 366]} nach={[360, 384]} />

      <Etikett x={696} y={540} anker="end" farbe={F.kupferHell}>
        Unterkiefer
      </Etikett>
      <Zeiger von={[520, 532]} nach={[352, 506]} />

      <Unterzeile x={360} y={676} anker="middle">
        Schmerz meist hier, nur auf einer Seite
      </Unterzeile>
    </Zeichnung>
  );
}
