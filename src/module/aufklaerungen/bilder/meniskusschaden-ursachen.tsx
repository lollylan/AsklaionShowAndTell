import { Etikett, F, Folge, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';
import { Glied } from './hand-herz-teile';
import { MeniskusVonOben } from './meniskusschaden';

/** Oben der Unfall (gebeugtes Knie wird verdreht), unten der Verschleiß (spröder Meniskus mit feinen Rissen). */
export default function MeniskusschadenUrsachen() {
  return (
    <Zeichnung titel="Oben: Unfall, das gebeugte und belastete Knie wird verdreht, zum Beispiel beim Sport. Unten: Verschleiß, viel häufiger, der Meniskus wird mit den Jahren spröde und bekommt feine Risse, eine kleine Bewegung reicht">
      {/* Bein mit gebeugtem Knie, Fuß fest am Boden */}
      <Glied d="M90 110 L230 190 L190 318 L262 322" breite={56} />
      <path d="M60 356 H320" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Folge ab={0.8}>
        <Pfeil d="M176 136 Q252 108 284 176" farbe={F.kupfer} breite={6} />
        <Pfeil d="M290 214 Q280 262 232 256" farbe={F.kupfer} breite={6} />
      </Folge>
      <Etikett x={380} y={150}>
        Unfall
      </Etikett>
      <Unterzeile x={380} y={186}>
        Knie gebeugt und belastet,
      </Unterzeile>
      <Unterzeile x={380} y={216}>
        dann verdreht
      </Unterzeile>
      <Unterzeile x={380} y={262}>
        oft beim Sport
      </Unterzeile>

      <path d="M60 396 L660 396" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Folge ab={1.6}>
        <MeniskusVonOben cx={190} cy={540} r={86} innen />
        <Etikett x={380} y={490} farbe={F.kupferHell}>
          Verschleiß
        </Etikett>
        <Unterzeile x={380} y={526}>
          viel häufiger
        </Unterzeile>
        <Unterzeile x={380} y={572}>
          Gewebe wird spröde,
        </Unterzeile>
        <Unterzeile x={380} y={602}>
          kleine Bewegung reicht
        </Unterzeile>
      </Folge>
      {/* feine Risse am inneren Rand */}
      <Wachsen d="M150 468 L172 452" farbe={F.kupfer} breite={5} ab={2.4} dauer={0.6} />
      <Wachsen d="M196 608 Q226 622 250 600" farbe={F.kupfer} breite={5} ab={2.8} dauer={0.8} />
      <Wachsen d="M258 540 L282 548" farbe={F.kupfer} breite={5} ab={3.3} dauer={0.6} />
      <Wachsen d="M236 476 L252 458" farbe={F.kupfer} breite={5} ab={3.7} dauer={0.6} />
    </Zeichnung>
  );
}
