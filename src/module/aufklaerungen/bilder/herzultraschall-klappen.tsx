import { Etikett, F, Fluss, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Herzklappen im Vergleich: gesund (öffnet weit), verengt (dicke Segel, schmaler Spalt) und
// undicht (schließt nicht, Blut fließt zurück). In Bewegung strömt das Blut: links kräftig,
// in der Mitte dünn, rechts rückwärts.

const OBEN = 170;
const UNTEN = 520;
const MITTE = 350;

function Gefaess({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 70} y={OBEN} width="140" height={UNTEN - OBEN} fill={F.petrol} />
      <path d={`M${x - 70} ${OBEN} L${x - 70} ${UNTEN} M${x + 70} ${OBEN} L${x + 70} ${UNTEN}`} stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

export default function HerzultraschallKlappen() {
  return (
    <Zeichnung titel="Drei Herzklappen im Vergleich: Die gesunde Klappe öffnet weit. Die verengte Klappe lässt nur einen dünnen Strahl durch. Die undichte Klappe schließt nicht, Blut fließt zurück.">
      {/* gesund: Segel weit offen */}
      <Gefaess x={130} />
      <path d={`M60 ${MITTE} L84 ${MITTE - 70} M200 ${MITTE} L176 ${MITTE - 70}`} stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      <Pfeil d={`M130 ${UNTEN - 30} L130 ${OBEN + 40}`} farbe={F.creme} breite={16} />
      <Fluss d={`M130 ${UNTEN - 20} L130 ${OBEN + 20}`} farbe={F.petrolDunkel} dauer={1.1} />

      {/* verengt: dicke, starre Segel, schmaler Spalt */}
      <Gefaess x={360} />
      <path d={`M290 ${MITTE} L340 ${MITTE - 34} M430 ${MITTE} L380 ${MITTE - 34}`} stroke={F.kupfer} strokeWidth="24" strokeLinecap="round" />
      <Pfeil d={`M360 ${UNTEN - 30} L360 ${OBEN + 40}`} farbe={F.creme} breite={5} />
      <Fluss d={`M360 ${UNTEN - 20} L360 ${OBEN + 20}`} farbe={F.creme} breite={5} dauer={2.4} />

      {/* undicht: Segel geschlossen, aber mit Lücke; Blut fließt zurück */}
      <Gefaess x={590} />
      <path d={`M520 ${MITTE - 20} L572 ${MITTE + 14} M660 ${MITTE - 20} L608 ${MITTE + 14}`} stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      <Pfeil d={`M590 ${OBEN + 60} L590 ${UNTEN - 50}`} farbe={F.kupferHell} breite={7} />
      <Fluss d={`M590 ${OBEN + 40} L590 ${UNTEN - 30}`} farbe={F.kupferHell} breite={6} dauer={1.8} />

      <Etikett x={130} y={70} anker="middle">
        Gesund
      </Etikett>
      <Etikett x={360} y={70} anker="middle" farbe={F.kupferHell}>
        Verengt
      </Etikett>
      <Etikett x={590} y={70} anker="middle" farbe={F.kupferHell}>
        Undicht
      </Etikett>
      <Unterzeile x={130} y={104} anker="middle">
        öffnet weit
      </Unterzeile>
      <Unterzeile x={360} y={104} anker="middle">
        öffnet zu wenig
      </Unterzeile>
      <Unterzeile x={590} y={104} anker="middle">
        schließt nicht dicht
      </Unterzeile>

      <Unterzeile x={130} y={576} anker="middle">
        Blut fließt frei
      </Unterzeile>
      <Unterzeile x={360} y={576} anker="middle">
        nur dünner Strahl
      </Unterzeile>
      <Unterzeile x={590} y={576} anker="middle">
        Blut fließt zurück
      </Unterzeile>

      <Etikett x={360} y={672} anker="middle">
        Klappen sind Ventile: nur eine Richtung
      </Etikett>
    </Zeichnung>
  );
}
