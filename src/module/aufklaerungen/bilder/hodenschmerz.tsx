import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Uhr } from './kinder-mann-frau-teile';

/** Zeitleiste: In den ersten sechs Stunden ist der Hoden meist zu retten, danach sinkt die Chance. */
export default function Hodenschmerz() {
  return (
    <Zeichnung titel="Zeitleiste bei plötzlichem Hodenschmerz: In den ersten sechs Stunden ist der Hoden meist zu retten, danach sinkt die Chance schnell, nach zwölf Stunden ist er oft verloren. Darunter: sofort in die Klinik oder 112, auch nachts">
      <Etikett x={360} y={84} anker="middle" farbe={F.kupferHell}>
        Jede Stunde zählt
      </Etikett>
      <g transform="translate(360 210)">
        <Uhr r={78} />
      </g>

      <rect x="80" y="350" width="280" height="54" fill={F.petrolHell} />
      <rect x="360" y="350" width="140" height="54" fill={F.kupferHell} />
      <rect x="500" y="350" width="140" height="54" fill={F.kupfer} />
      <rect x="80" y="350" width="560" height="54" rx="4" fill="none" stroke={F.linie} strokeWidth="4" />
      <path d="M360 340 L360 414" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
      <Wachsen d="M80 430 L640 430" farbe={F.linie} breite={5} dauer={5} ab={0.6} />
      <Unterzeile x={80} y={466}>
        Beginn
      </Unterzeile>
      <Unterzeile x={360} y={466} anker="middle" farbe={F.linie}>
        6 Stunden
      </Unterzeile>
      <Unterzeile x={640} y={466} anker="end">
        12 Stunden
      </Unterzeile>
      <Folge ab={1.2}>
        <Etikett x={220} y={326} anker="middle">
          meist zu retten
        </Etikett>
      </Folge>
      <Folge ab={3.4}>
        <Etikett x={500} y={326} anker="middle" farbe={F.kupferHell}>
          Chance sinkt
        </Etikett>
      </Folge>

      <Folge ab={5}>
        <rect x="60" y="540" width="600" height="124" rx="26" fill={F.petrolDunkel} stroke={F.kupferHell} strokeWidth="4" />
        <Etikett x={360} y={594} anker="middle" farbe={F.kupferHell}>
          sofort in die Klinik oder 112
        </Etikett>
        <Unterzeile x={360} y={632} anker="middle" farbe={F.linie}>
          nicht abwarten, auch nachts
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
