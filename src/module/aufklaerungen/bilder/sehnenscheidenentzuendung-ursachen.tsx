import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Glied } from './hand-herz-teile';

/** Ein Baby wird unter den Achseln hochgehoben: die Daumen sind abgespreizt, das Handgelenk knickt ab. */
export default function SehnenscheidenentzuendungUrsachen() {
  return (
    <Zeichnung titel="Ein Baby wird mit beiden Händen unter den Achseln hochgehoben. Die Daumen sind dabei weit abgespreizt, an der Daumenseite der Handgelenke entsteht die Überlastung. Das passiert viele Male am Tag. Auch Wringen und kräftiges Zugreifen belasten die Stelle">
      {/* Baby */}
      <Glied d="M318 300 L276 226" breite={30} farbe={F.petrol} />
      <Glied d="M402 300 L444 226" breite={30} farbe={F.petrol} />
      <Glied d="M334 430 L318 500" breite={34} farbe={F.petrol} />
      <Glied d="M386 430 L402 500" breite={34} farbe={F.petrol} />
      <rect x="300" y="262" width="120" height="180" rx="54" {...KONTUR} fill={F.petrol} />
      <circle cx="360" cy="196" r="62" {...KONTUR} fill={F.creme} />
      <path d="M338 190 h2 M380 190 h2" stroke={F.tief} strokeWidth="7" strokeLinecap="round" />
      <path d="M344 216 Q360 230 376 216" fill="none" stroke={F.tief} strokeWidth="4" strokeLinecap="round" />

      {/* Arme und Hände der Eltern: Finger um den Rumpf, Daumen nach oben abgespreizt */}
      <Glied d="M90 520 L250 372" breite={56} />
      <Glied d="M630 520 L470 372" breite={56} />
      <Glied d="M250 372 L306 356" breite={40} />
      <Glied d="M470 372 L414 356" breite={40} />
      <Glied d="M258 352 L300 284" breite={24} />
      <Glied d="M462 352 L420 284" breite={24} />
      <circle className="sehnenscheidenentzuendung-schmerz" cx="232" cy="376" r="30" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <circle className="sehnenscheidenentzuendung-schmerz" cx="488" cy="376" r="30" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />

      <Folge ab={0.8}>
        <Etikett x={40} y={110}>
          Daumen
        </Etikett>
        <Unterzeile x={40} y={142}>
          abgespreizt
        </Unterzeile>
        <Zeiger von={[150, 150]} nach={[280, 312]} />
      </Folge>
      <Folge ab={1.6}>
        <Etikett x={680} y={110} anker="end" farbe={F.kupferHell}>
          überlastet
        </Etikett>
        <Unterzeile x={680} y={142} anker="end">
          Daumenseite
        </Unterzeile>
        <Zeiger von={[610, 152]} nach={[500, 352]} />
      </Folge>
      <Folge ab={2.4}>
        <Etikett x={360} y={610} anker="middle">
          viele Male am Tag
        </Etikett>
        <Unterzeile x={360} y={646} anker="middle">
          auch: Wringen, kräftiges Zugreifen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
