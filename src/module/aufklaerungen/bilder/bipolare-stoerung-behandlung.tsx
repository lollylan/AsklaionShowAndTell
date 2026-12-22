import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Vorbeugung: Oben schlägt die Stimmung ohne Schutz weit aus, unten bleibt sie mit einem
// Stimmungsstabilisierer nahe am ausgeglichenen Bereich. Der Balken zeigt, dass das Medikament
// durchgehend genommen wird. In Bewegung zeichnen sich erst die obere, dann die untere Kurve.

const OHNE =
  'M70 210 C110 210 120 120 160 120 S210 210 240 210 S290 300 340 300 S400 210 430 210 S470 125 510 125 S560 210 590 210 S620 290 650 290';
const MIT =
  'M70 470 C110 470 120 448 160 448 S210 470 240 470 S290 492 340 492 S400 470 430 470 S470 450 510 450 S560 470 590 470 S620 488 650 488';

export default function BipolareStoerungBehandlung() {
  return (
    <Zeichnung titel="Zwei Stimmungskurven: Ohne Vorbeugung schlägt die Stimmung immer wieder weit nach oben und unten aus. Mit einem dauerhaft eingenommenen Stimmungsstabilisierer bleiben die Schwankungen klein und nahe am ausgeglichenen Bereich.">
      <Etikett x={70} y={66} farbe={F.kupferHell}>
        Ohne Vorbeugung
      </Etikett>
      <rect x="70" y="180" width="580" height="60" rx="8" fill={F.petrol} opacity="0.55" />
      <Wachsen d={OHNE} farbe={F.kupfer} breite={6} dauer={3.5} ab={0.4} />

      <Etikett x={70} y={392}>
        Mit Vorbeugung
      </Etikett>
      <rect x="70" y="440" width="580" height="60" rx="8" fill={F.petrol} opacity="0.55" />
      <Wachsen d={MIT} farbe={F.linie} breite={6} dauer={3.5} ab={4.4} />

      <Folge ab={4.4}>
        <rect x="70" y="540" width="580" height="56" rx="28" fill={F.petrolHell} />
        <Etikett x={360} y={577} anker="middle">
          Stimmungsstabilisierer
        </Etikett>
      </Folge>
      <Unterzeile x={360} y={640} anker="middle">
        jeden Tag, auch in guten Zeiten
      </Unterzeile>
    </Zeichnung>
  );
}
