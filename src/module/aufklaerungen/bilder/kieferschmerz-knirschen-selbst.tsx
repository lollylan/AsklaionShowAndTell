import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const ZAHN_X = [198, 264, 330, 396, 462];

function Reihe({ y }: { y: number }) {
  return (
    <g fill={F.creme} stroke={F.linie} strokeWidth="3">
      {ZAHN_X.map((x) => (
        <rect key={x} x={x} y={y} width="60" height="60" rx="14" />
      ))}
    </g>
  );
}

/** Oben die Ruhelage: Zähne auseinander. Unten drei Hilfen: Merkpunkt, Wärme, Massage. */
export default function KieferschmerzKnirschenSelbst() {
  return (
    <Zeichnung titel="Oben zwei Zahnreihen mit einem Spalt dazwischen: In Ruhe berühren sich die Zähne nicht, die Lippen sind geschlossen. Unten drei Hilfen: ein farbiger Merkpunkt als Erinnerung, Wärme auf die Wange, Massage der Kaumuskeln">
      <Etikett x={360} y={70} anker="middle" farbe={F.kupferHell}>
        Lippen zu, Zähne auseinander
      </Etikett>
      <Reihe y={110} />
      <g className="kieferschmerz-knirschen-selbst-unten">
        <Reihe y={210} />
      </g>
      <Pfeil d="M150 190 L150 148" farbe={F.kupferHell} />
      <Pfeil d="M150 190 L150 232" farbe={F.kupferHell} />
      <Pfeil d="M570 190 L570 148" farbe={F.kupferHell} />
      <Pfeil d="M570 190 L570 232" farbe={F.kupferHell} />
      <Unterzeile x={360} y={320} anker="middle">
        In Ruhe berühren sich die Zähne nicht
      </Unterzeile>

      <path d="M60 370 L660 370" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Folge ab={1.5}>
        {/* Merkpunkt am Bildschirm */}
        <rect x="76" y="420" width="108" height="76" rx="8" {...KONTUR} fill={F.petrolDunkel} />
        <path d="M130 496 L130 514 M104 516 L156 516" {...KONTUR} />
        <circle cx="160" cy="442" r="13" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
        <Etikett x={130} y={572} anker="middle">
          Merkpunkt
        </Etikett>
        <Unterzeile x={130} y={602} anker="middle">
          Presse ich?
        </Unterzeile>
      </Folge>

      <Folge ab={2.5}>
        {/* Wärmekissen */}
        <rect x="306" y="462" width="108" height="54" rx="20" {...KONTUR} fill={F.kupfer} />
        <path d="M332 446 q-10 -12 0 -24 M360 446 q-10 -12 0 -24 M388 446 q-10 -12 0 -24" {...KONTUR} stroke={F.kupferHell} />
        <Etikett x={360} y={572} anker="middle">
          Wärme
        </Etikett>
        <Unterzeile x={360} y={602} anker="middle">
          auf die Wange
        </Unterzeile>
      </Folge>

      <Folge ab={3.5}>
        {/* Kreisende Massage */}
        <circle cx="590" cy="470" r="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <Pfeil d="M552 446 A46 46 0 0 1 630 450" farbe={F.kupferHell} breite={4} />
        <Pfeil d="M628 494 A46 46 0 0 1 550 490" farbe={F.kupferHell} breite={4} />
        <Etikett x={590} y={572} anker="middle">
          Massage
        </Etikett>
        <Unterzeile x={590} y={602} anker="middle">
          der Kaumuskeln
        </Unterzeile>
      </Folge>

      <Unterzeile x={360} y={672} anker="middle">
        weiche Kost, kein Kaugummi
      </Unterzeile>
    </Zeichnung>
  );
}
