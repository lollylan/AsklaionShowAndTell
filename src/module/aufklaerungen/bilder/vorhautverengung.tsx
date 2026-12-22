import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './mann-teile';

/** Vergleich von der Seite: oben lässt sich die Vorhaut zurückstreifen, unten hält ein enger Ring sie vorn fest. */
export default function Vorhautverengung() {
  return (
    <Zeichnung titel="Seitenansicht der Penisspitze. Oben normal: Die Vorhaut ist hinter die Eichel zurückgestreift, die Eichel liegt frei. Unten verengt: Die Vorhaut liegt über der Eichel, vorn sitzt ein enger Ring, sie lässt sich nicht zurückziehen">
      <Etikett x={70} y={84}>
        normal
      </Etikett>
      <g transform="translate(70 190)">
        <Glied art="frei" />
      </g>
      <Unterzeile x={620} y={90} anker="end">
        Eichel frei
      </Unterzeile>
      <Zeiger von={[560, 100]} nach={[520, 160]} />
      <Wachsen d="M560 282 L392 282" farbe={F.leise} breite={5} dauer={1.2} ab={0.4} />
      <Pfeil d="M400 282 L384 282" farbe={F.leise} />
      <Unterzeile x={360} y={322} anker="middle">
        Vorhaut geht zurück
      </Unterzeile>

      <Folge ab={1.6}>
        <Etikett x={70} y={414} farbe={F.kupferHell}>
          verengt
        </Etikett>
        <g transform="translate(70 520)">
          <Glied art="eng" />
        </g>
      </Folge>
      <Folge ab={2.6}>
        <Unterzeile x={660} y={420} anker="end" farbe={F.kupferHell}>
          enger Ring
        </Unterzeile>
        <Zeiger von={[620, 430]} nach={[602, 494]} />
        <path d="M560 616 L470 616" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
        <path d="M462 598 L462 634" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
        <Unterzeile x={360} y={668} anker="middle" farbe={F.kupferHell}>
          geht nicht zurück
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
