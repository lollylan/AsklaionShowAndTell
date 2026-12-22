import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './hand-herz-teile';

// Kräftigen im Sitzen: Der Unterschenkel wird gestreckt, der Oberschenkelmuskel arbeitet.
// Ruhend ist das Bein gestreckt; in Bewegung hebt und senkt es sich langsam
// (Klasse meniskusschaden-uebungen-bein in bewegung-gelenke-weitere.css).

export default function MeniskusschadenUebungen() {
  return (
    <Zeichnung titel="Eine Person sitzt auf einem Stuhl und streckt das Knie: Der Oberschenkelmuskel arbeitet und stützt das Knie. Darunter: regelmäßig üben, über Wochen bis Monate. Eine Kniespiegelung bringt bei Verschleiß keinen Vorteil">
      {/* Stuhl */}
      <path d="M96 60 V300 M96 300 H300 M110 300 V430 M286 300 V430" fill="none" stroke={F.leise} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Rumpf und Oberschenkel */}
      <Glied d="M150 96 L150 262 L330 262" breite={60} />
      {/* Ausgangsstellung, gestrichelt */}
      <path d="M330 262 L330 420" stroke={F.leise} strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" />
      {/* Unterschenkel mit Fuß, gestreckt */}
      <g className="meniskusschaden-uebungen-bein">
        <Glied d="M330 262 L500 262 L512 222" breite={46} />
      </g>
      {/* Oberschenkelmuskel */}
      <path d="M176 240 Q250 214 312 244" fill="none" stroke={F.kupferHell} strokeWidth="12" strokeLinecap="round" />
      <circle cx="330" cy="262" r="14" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <Folge ab={0.8}>
        <Pfeil d="M378 404 Q470 392 506 320" farbe={F.leise} breite={5} />
      </Folge>
      <Folge ab={1.4}>
        <Etikett x={360} y={120}>
          Muskeln kräftigen
        </Etikett>
        <Unterzeile x={360} y={154}>
          sie stützen das Knie
        </Unterzeile>
        <Zeiger von={[352, 132]} nach={[250, 226]} />
      </Folge>

      <path d="M60 470 L660 470" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Folge ab={2.2}>
        <Etikett x={60} y={530}>
          Regelmäßig üben
        </Etikett>
        <Unterzeile x={60} y={564}>
          über Wochen bis Monate
        </Unterzeile>
      </Folge>
      <Folge ab={3}>
        <Etikett x={60} y={630} farbe={F.kupferHell}>
          Kniespiegelung bei Verschleiß
        </Etikett>
        <Unterzeile x={60} y={664}>
          in Studien kein Vorteil gegenüber Übungen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
