import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Tasse, Zitterbogen } from './nerven-weitere-teile';

// Spirale, wie man sie bei essenziellem Tremor zeichnet: Die Linie wird wellig.
const SPIRALE = (() => {
  let d = '';
  for (let i = 0; i <= 360; i++) {
    const w = (i / 360) * 3.25 * 2 * Math.PI;
    const r = 8 + (i / 360) * 96 + Math.sin(i * 0.55) * (1.5 + i / 70);
    d += `${i ? 'L' : 'M'}${(Math.cos(w) * r).toFixed(1)} ${(Math.sin(w) * r).toFixed(1)} `;
  }
  return d;
})();

/** Essenzieller Tremor: Die Hände zittern beim Halten und Tun, eine gezeichnete Spirale wird wellig. */
export default function Zittern() {
  return (
    <Zeichnung titel="Essenzieller Tremor: Links eine Hand, die eine Tasse hält und dabei zittert. Rechts eine von Hand gezeichnete Spirale, deren Linie wellig ist. Darunter: beide Hände, oft auch Kopf oder Stimme, in Ruhe meist weg, oft in der Familie">
      <Etikett x={200} y={84} anker="middle">
        Beim Halten
      </Etikett>
      <Unterzeile x={200} y={116} anker="middle">
        und beim Tun
      </Unterzeile>
      <g transform="translate(214 280)">
        <g transform="scale(1.35)">
          <g className="zittern-tasse-form">
            <Tasse hand />
          </g>
        </g>
        <Zitterbogen w={170} h={46} />
      </g>

      <Etikett x={530} y={84} anker="middle">
        Spirale zeichnen
      </Etikett>
      <Unterzeile x={530} y={116} anker="middle">
        die Linie wird wellig
      </Unterzeile>
      <g transform="translate(530 286)">
        <Wachsen d={SPIRALE} farbe={F.kupferHell} breite={4} dauer={4} ab={0.8} />
      </g>

      <line x1="40" y1="446" x2="680" y2="446" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      <Etikett x={360} y={504} anker="middle" farbe={F.kupferHell}>
        Essenzieller Tremor
      </Etikett>
      <Folge ab={1.2}>
        <Unterzeile x={360} y={552} anker="middle">
          beide Hände, oft auch Kopf oder Stimme
        </Unterzeile>
      </Folge>
      <Folge ab={2}>
        <Unterzeile x={360} y={596} anker="middle">
          in Ruhe meist weg
        </Unterzeile>
      </Folge>
      <Folge ab={2.8}>
        <Unterzeile x={360} y={640} anker="middle">
          oft mehrere in der Familie
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
