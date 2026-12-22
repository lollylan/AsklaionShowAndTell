import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Fieberthermometer mit den Bereichen: normal, leicht erhöht, Fieber, hohes Fieber, über 40 Grad.
// In Bewegung steigt die Säule bis ins Fieber, danach erscheinen die Bereiche von unten nach oben.

/** Höhe im Bild für eine Temperatur in Grad. */
const y = (grad: number) => 620 - (grad - 36) * 100;

const BEREICHE: { von: number; bis: number; farbe: string }[] = [
  { von: 36, bis: 37.5, farbe: F.petrol },
  { von: 37.5, bis: 38, farbe: F.petrolHell },
  { von: 38, bis: 39, farbe: F.kupferHell },
  { von: 39, bis: 40, farbe: F.kupfer },
  { von: 40, bis: 41, farbe: F.creme },
];

export default function FieberErwachsene() {
  return (
    <Zeichnung titel="Fieberthermometer von 36 bis 41 Grad. Um 37 Grad ist normal, darüber leicht erhöht, ab etwa 38 Grad Fieber, ab etwa 39 Grad hohes Fieber, über 40 Grad sofort Hilfe holen. Rechts: Schüttelfrost heißt, die Temperatur steigt, Schwitzen heißt, sie fällt.">
      {/* Thermometer */}
      <rect x="178" y="90" width="44" height="570" rx="22" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      <circle cx="200" cy="660" r="38" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <Wachsen d={`M200 640 L200 ${y(38.6)}`} farbe={F.kupfer} breite={20} dauer={2.4} ab={0.3} kappe="butt" />

      {/* Skala */}
      {[36, 37, 38, 39, 40, 41].map((g) => (
        <g key={g}>
          <path d={`M150 ${y(g)} L176 ${y(g)}`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
          <text x="138" y={y(g) + 8} textAnchor="end" fontSize="22" fill={F.leise}>
            {g}
          </text>
        </g>
      ))}

      {/* Bereiche */}
      {BEREICHE.map((b) => (
        <rect key={b.von} x="246" y={y(b.bis) + 3} width="22" height={y(b.von) - y(b.bis) - 6} rx="8" fill={b.farbe} />
      ))}

      <Folge ab={0.4}>
        <Etikett x={292} y={552}>
          normal
        </Etikett>
        <Unterzeile x={292} y={580}>
          um 37 Grad
        </Unterzeile>
      </Folge>
      <Folge ab={1.2}>
        <Unterzeile x={292} y={453}>
          leicht erhöht
        </Unterzeile>
      </Folge>
      <Folge ab={2}>
        <Etikett x={292} y={366} farbe={F.kupferHell}>
          Fieber
        </Etikett>
        <Unterzeile x={292} y={394}>
          ab etwa 38 Grad
        </Unterzeile>
      </Folge>
      <Folge ab={2.8}>
        <Etikett x={292} y={266} farbe={F.kupferHell}>
          hohes Fieber
        </Etikett>
        <Unterzeile x={292} y={294}>
          ab etwa 39 Grad
        </Unterzeile>
      </Folge>
      <Folge ab={3.6}>
        <Etikett x={292} y={166}>
          über 40 Grad
        </Etikett>
        <Unterzeile x={292} y={194}>
          sofort Hilfe holen
        </Unterzeile>
      </Folge>

      {/* Steigen und Fallen */}
      <Folge ab={4.6}>
        <Pfeil d="M610 440 L610 350" farbe={F.kupferHell} breite={7} />
        <Unterzeile x={610} y={476} anker="middle">
          Schüttelfrost:
        </Unterzeile>
        <Unterzeile x={610} y={504} anker="middle">
          es steigt
        </Unterzeile>
        <Pfeil d="M610 560 L610 630" farbe={F.leise} breite={7} />
        <Unterzeile x={610} y={670} anker="middle">
          Schwitzen:
        </Unterzeile>
        <Unterzeile x={610} y={698} anker="middle">
          es fällt
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
