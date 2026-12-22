import { Etikett, F, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Vergleich zweier Thermometer: Hitzeerschöpfung (Temperatur etwas erhöht, Haut blass und feucht)
// und Hitzschlag (über 40 Grad, verwirrt oder bewusstlos, Notruf). Die Säulen steigen in Bewegung.

const FUSS = 420; // Mitte der Kugel
const KOPF = 150; // oberes Ende des Röhrchens

function Thermometer({ x, hoehe, farbe, ab }: { x: number; hoehe: number; farbe: string; ab: number }) {
  return (
    <g>
      <rect x={x - 22} y={KOPF} width="44" height={FUSS - KOPF} rx="22" {...KONTUR} fill={F.tief} />
      <circle cx={x} cy={FUSS} r="42" {...KONTUR} fill={farbe} />
      <Wachsen d={`M${x} ${FUSS - 30} L${x} ${FUSS - hoehe}`} farbe={farbe} breite={22} dauer={2.5} ab={ab} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${x + 32} ${KOPF + 30 + i * 44} l18 0`} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      ))}
    </g>
  );
}

export default function HitzeschutzNotfall() {
  return (
    <Zeichnung titel="Vergleich: Bei der Hitzeerschöpfung ist die Haut blass und feucht, man ist schwach, durstig und schwindelig. Beim Hitzschlag steigt die Körpertemperatur über 40 Grad, die Haut ist heiß, der Mensch verwirrt oder bewusstlos: sofort den Notruf 112 wählen.">
      <Etikett x={190} y={80} anker="middle">
        Hitzeerschöpfung
      </Etikett>
      <Etikett x={530} y={80} anker="middle" farbe={F.kupferHell}>
        Hitzschlag
      </Etikett>
      <path d="M360 50 L360 690" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" opacity="0.5" />

      <Thermometer x={120} hoehe={130} farbe={F.kupferHell} ab={0.3} />
      <Thermometer x={450} hoehe={250} farbe={F.kupfer} ab={2.8} />

      <Unterzeile x={182} y={296}>
        über 38 Grad:
      </Unterzeile>
      <Unterzeile x={182} y={324}>
        zum Arzt
      </Unterzeile>
      <Etikett x={512} y={186} farbe={F.kupferHell}>
        über 40 Grad
      </Etikett>

      <Unterzeile x={190} y={520} anker="middle">
        blass, feucht, schwach
      </Unterzeile>
      <Unterzeile x={190} y={550} anker="middle">
        Durst, Schwindel, Übelkeit
      </Unterzeile>
      <Etikett x={190} y={620} anker="middle">
        Kühlen, trinken
      </Etikett>

      <Unterzeile x={530} y={520} anker="middle">
        heiße Haut, verwirrt,
      </Unterzeile>
      <Unterzeile x={530} y={550} anker="middle">
        benommen, bewusstlos
      </Unterzeile>
      <rect x="420" y="582" width="220" height="60" rx="30" fill={F.kupfer} />
      <Etikett x={530} y={621} anker="middle">
        Sofort 112
      </Etikett>
    </Zeichnung>
  );
}
