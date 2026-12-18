import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Zeh } from './haut-infekte-teile';

/** Nagelplatte mit runder, zu kurzer Schnittkante (x = Mitte). */
function NagelRund({ x }: { x: number }) {
  return (
    <path
      d={`M${x - 80} 370 L${x - 80} 236 C${x - 70} 196 ${x - 40} 184 ${x} 184 C${x + 40} 184 ${x + 70} 196 ${x + 80} 236 L${x + 80} 370 Z`}
      fill={F.petrolHell}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Nagelplatte mit gerader Schnittkante, Ecken frei. */
function NagelGerade({ x }: { x: number }) {
  return (
    <path
      d={`M${x - 80} 370 L${x - 80} 176 L${x + 80} 176 L${x + 80} 370 Z`}
      fill={F.petrolHell}
      stroke={F.linie}
      strokeWidth="4"
      strokeLinejoin="round"
    />
  );
}

/** Ursachen: rund und zu kurz geschnittene Nägel im Vergleich zu geraden; enge Schuhe drücken. */
export default function EingewachsenerZehennagelUrsachen() {
  return (
    <Zeichnung titel="Oben zwei Zehennägel von oben. Links rund und zu kurz geschnitten: die Ecken liegen unter der Haut und wachsen ein. Rechts gerade geschnitten: die Ecken ragen frei über die Haut. Unten ein enger, spitzer Schuh, der die Zehen von beiden Seiten zusammendrückt">
      <Zeh x={200} unten={370} />
      <NagelRund x={200} />
      <path d="M112 236 L126 222 M288 236 L274 222" stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
      <Etikett x={200} y={420} anker="middle" farbe={F.kupferHell}>
        rund, zu kurz
      </Etikett>
      <Unterzeile x={200} y={452} anker="middle">
        Ecken wachsen ein
      </Unterzeile>

      <Folge ab={1.0}>
        <Zeh x={520} unten={370} />
        <NagelGerade x={520} />
        <path d="M486 60 L510 84 L556 36" fill="none" stroke={F.petrolHell} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={520} y={420} anker="middle">
          gerade
        </Etikett>
        <Unterzeile x={520} y={452} anker="middle">
          Ecken bleiben frei
        </Unterzeile>
      </Folge>

      <Folge ab={2.0}>
        {/* enger Schuh von oben */}
        <path d="M146 700 L146 612 C146 560 190 506 220 496 C250 506 294 560 294 612 L294 700" {...KONTUR} fill={F.petrolDunkel} />
        {[
          [180, 604, 20, 34],
          [212, 572, 15, 27],
          [242, 580, 14, 25],
          [268, 604, 12, 21],
        ].map(([cx, cy, rx, ry]) => (
          <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        ))}
        <Pfeil d="M76 620 L130 620" farbe={F.kupfer} breite={6} />
        <Pfeil d="M364 620 L310 620" farbe={F.kupfer} breite={6} />
        <Etikett x={420} y={590}>
          enge Schuhe
        </Etikett>
        <Unterzeile x={420} y={624}>
          drücken die Haut
        </Unterzeile>
        <Unterzeile x={420} y={652}>
          gegen den Nagel
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
