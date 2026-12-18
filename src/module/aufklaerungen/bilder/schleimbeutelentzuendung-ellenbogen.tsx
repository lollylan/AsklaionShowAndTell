import { Etikett, F, Folge, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './hand-herz-teile';

/** Gebeugter Arm von der Seite, an der Ellenbogenspitze eine eiförmige Schwellung. */
export default function SchleimbeutelentzuendungEllenbogen() {
  return (
    <Zeichnung titel="Gebeugter Arm von der Seite: Oberarm senkrecht, Unterarm waagerecht. An der Spitze des Ellenbogens sitzt eine weiche Schwellung, etwa so groß wie ein Ei. Ein Pfeil von unten zeigt den Druck beim Aufstützen">
      <Glied d="M300 110 L300 410 L600 410" breite={92} />
      <ellipse cx="634" cy="404" rx="52" ry="46" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d="M612 372 Q640 360 660 378" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" opacity="0.7" />

      <g className="schleimbeutelentzuendung-ellenbogen-beule-form">
        <ellipse cx="246" cy="466" rx="50" ry="44" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      </g>

      <Etikett x={360} y={540} farbe={F.kupferHell}>
        Schwellung wie ein Ei
      </Etikett>
      <Unterzeile x={360} y={574}>
        an der Ellenbogenspitze
      </Unterzeile>
      <Zeiger von={[354, 532]} nach={[288, 484]} />

      <Folge ab={2.4}>
        <Pfeil d="M246 650 L246 534" farbe={F.leise} breite={5} />
        <Unterzeile x={60} y={690}>
          Druck beim Aufstützen
        </Unterzeile>
      </Folge>
      <Unterzeile x={360} y={200}>
        Oberarm
      </Unterzeile>
      <Unterzeile x={460} y={330} anker="middle">
        Unterarm
      </Unterzeile>
    </Zeichnung>
  );
}
