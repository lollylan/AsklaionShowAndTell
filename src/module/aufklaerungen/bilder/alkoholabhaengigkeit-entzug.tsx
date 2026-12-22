import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Zwei Wege durch den Entzug: oben allein und plötzlich (die Unruhe schaukelt sich auf, Gefahr von
// Krampfanfall und Delir), unten ärztlich begleitet (die Unruhe klingt ab). Die Linien zeichnen
// sich in Bewegung von links nach rechts.

const AUF =
  'M70 240 L110 232 L140 250 L170 224 L200 258 L230 212 L260 270 L290 198 L320 284 L350 182 L380 292 L410 168 L440 296 L470 172 L500 250';
const AB =
  'M70 570 C85 520 100 520 115 570 C130 615 145 615 160 570 C173 532 186 532 199 570 C210 600 221 600 232 570 C242 546 252 546 262 570 C270 586 278 586 286 570 C330 566 420 570 500 570';

export default function AlkoholabhaengigkeitEntzug() {
  return (
    <Zeichnung titel="Oben: Wer täglich trinkt und allein plötzlich aufhört, riskiert einen Krampfanfall oder ein Delir. Unten: Mit ärztlicher Begleitung lindern Medikamente die Entzugszeichen, der Entzug verläuft sicher; ein qualifizierter Entzug dauert in der Regel drei Wochen.">
      <Etikett x={60} y={84} farbe={F.kupferHell}>
        Allein und plötzlich aufhören
      </Etikett>
      <Unterzeile x={60} y={116}>
        gefährlich bei täglichem Trinken
      </Unterzeile>
      <Wachsen d={AUF} farbe={F.kupfer} breite={5} dauer={2.6} ab={0.6} />
      <Folge ab={3.2} von={0}>
        <path d="M600 190 L646 268 L554 268 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <path d="M600 218 L600 242" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
        <circle cx="600" cy="255" r="4" fill={F.linie} />
        <Etikett x={670} y={342} anker="end">
          Krampfanfall, Delir
        </Etikett>
      </Folge>

      <path d="M60 372 L660 372" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      <Etikett x={60} y={436}>
        Mit ärztlicher Begleitung
      </Etikett>
      <Unterzeile x={60} y={468}>
        Medikamente lindern und schützen
      </Unterzeile>
      <Wachsen d={AB} farbe={F.petrolHell} breite={5} dauer={2.6} ab={4.2} />
      <Folge ab={6.8} von={0}>
        <circle cx="600" cy="566" r="40" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <path className="zeichnung__aufrecht" d="M582 566 L596 580 L620 552" fill="none" stroke={F.linie} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={60} y={656}>
          Sicher durch den Entzug
        </Etikett>
        <Unterzeile x={60} y={688}>
          qualifizierter Entzug: in der Regel 3 Wochen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
