import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';
import { Glied } from './hand-herz-teile';

// Zwei Übungen: oben dehnen (Arm gestreckt, Handfläche nach oben, die andere Hand zieht die
// Finger nach unten), unten kräftigen (Unterarm liegt auf, die Hand mit Flasche sinkt langsam).
// Ruhend ist die Hand unten; in Bewegung sinkt sie langsam aus der angehobenen Stellung
// (Klasse golferellenbogen-uebungen-hand in bewegung-gelenke-weitere.css).

export default function GolferellenbogenUebungen() {
  return (
    <Zeichnung titel="Zwei Übungen. Oben dehnen: Arm nach vorn strecken, Handfläche nach oben, mit der anderen Hand die Finger sanft nach unten ziehen. Unten kräftigen: Unterarm auf den Tisch legen, Handfläche nach oben, eine kleine Flasche in der Hand, die Hand ganz langsam sinken lassen">
      <Etikett x={60} y={80}>
        Dehnen
      </Etikett>
      <Unterzeile x={60} y={114}>
        Arm gestreckt, Handfläche nach oben
      </Unterzeile>
      {/* gestreckter Arm, Hand nach unten gebogen */}
      <Glied d="M60 220 L400 220" breite={50} />
      <Glied d="M400 220 L452 300" breite={36} />
      {/* Zug an der Innenseite des Unterarms */}
      <path d="M190 252 Q290 266 380 250" fill="none" stroke={F.kupferHell} strokeWidth="8" strokeLinecap="round" />
      {/* die andere Hand greift die Finger */}
      <Glied d="M620 330 L500 316 L462 296" breite={30} farbe={F.petrol} />
      <Folge ab={0.8}>
        <Pfeil d="M500 196 Q540 230 520 280" farbe={F.leise} breite={5} />
        <Unterzeile x={540} y={190}>
          sanft ziehen
        </Unterzeile>
      </Folge>

      <path d="M60 380 L660 380" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={60} y={440}>
        Kräftigen
      </Etikett>
      <Unterzeile x={60} y={474}>
        Hand ganz langsam sinken lassen
      </Unterzeile>
      {/* Tisch */}
      <path d="M60 612 H420 M100 612 V700 M380 612 V700" fill="none" stroke={F.leise} strokeWidth="8" strokeLinecap="round" />
      {/* Unterarm liegt auf, Hand ragt über die Kante */}
      <Glied d="M90 580 L420 580" breite={50} />
      <path d="M430 580 L500 520" stroke={F.leise} strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" />
      <g className="golferellenbogen-uebungen-hand">
        <Glied d="M430 580 L500 624" breite={36} />
        <rect x="474" y="560" width="40" height="92" rx="12" {...KONTUR} fill={F.kupferHell} transform="rotate(32 494 606)" />
      </g>
      <Folge ab={1.6}>
        <Pfeil d="M560 520 Q596 560 580 622" farbe={F.kupferHell} breite={5} />
        <Unterzeile x={610} y={580}>
          langsam
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
