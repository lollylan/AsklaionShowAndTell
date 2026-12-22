import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Nach dem Herzinfarkt: welche Medikamente wie lange, und der Weg von der Klinik über die Reha zum Herzsport. */
export default function HerzinfarktDanach() {
  return (
    <Zeichnung titel="Oben drei Balken für die Medikamente nach dem Herzinfarkt: ASS auf Dauer, ein zweiter Plättchenhemmer meist für zwölf Monate, ein Cholesterinsenker auf Dauer. Unten der Weg: von der Klinik in die Reha für etwa drei Wochen, danach Herzsport auf Dauer">
      {/* Zeitmarke ein Jahr */}
      <line x1="372" y1="182" x2="372" y2="332" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
      <Unterzeile x={372} y={362} anker="middle">
        1 Jahr
      </Unterzeile>
      <Unterzeile x={40} y={362}>
        Infarkt
      </Unterzeile>

      {/* ASS */}
      <Etikett x={40} y={70}>
        ASS
      </Etikett>
      <Unterzeile x={680} y={70} anker="end">
        auf Dauer
      </Unterzeile>
      <path d="M40 100 L680 100" stroke={F.petrolDunkel} strokeWidth="26" strokeLinecap="round" />
      <Wachsen d="M40 100 L680 100" farbe={F.petrolHell} breite={26} dauer={2.2} ab={0.4} />
      <path d="M654 88 L668 100 L654 112" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      {/* zweiter Plättchenhemmer */}
      <Etikett x={40} y={168} farbe={F.kupferHell}>
        Zweiter Plättchenhemmer
      </Etikett>
      <path d="M40 198 L372 198" stroke={F.petrolDunkel} strokeWidth="26" strokeLinecap="round" />
      <Wachsen d="M40 198 L372 198" farbe={F.kupfer} breite={26} dauer={1.4} ab={0.9} />
      <Unterzeile x={400} y={206}>
        meist 12 Monate
      </Unterzeile>

      {/* Cholesterinsenker */}
      <Etikett x={40} y={266}>
        Cholesterinsenker
      </Etikett>
      <Unterzeile x={680} y={266} anker="end">
        auf Dauer
      </Unterzeile>
      <path d="M40 296 L680 296" stroke={F.petrolDunkel} strokeWidth="26" strokeLinecap="round" />
      <Wachsen d="M40 296 L680 296" farbe={F.petrolHell} breite={26} dauer={2.2} ab={1.4} />
      <path d="M654 284 L668 296 L654 308" fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      <line x1="40" y1="392" x2="680" y2="392" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />

      {/* Klinik */}
      <Folge ab={2.6}>
        <rect x="62" y="452" width="116" height="118" rx="6" {...KONTUR} fill={F.petrol} />
        <rect x="100" y="522" width="40" height="48" fill={F.tief} stroke={F.linie} strokeWidth="3" />
        <path d="M120 468 L120 508 M100 488 L140 488" fill="none" stroke={F.creme} strokeWidth="12" />
        <Etikett x={120} y={614} anker="middle">
          Krankenhaus
        </Etikett>
      </Folge>

      <Pfeil d="M204 512 L266 512" farbe={F.leise} />

      {/* Reha: Fahrrad-Ergometer */}
      <Folge ab={3.4}>
        <circle cx="330" cy="538" r="32" {...KONTUR} fill={F.petrolDunkel} />
        <circle cx="330" cy="538" r="6" fill={F.linie} />
        <path d="M330 538 L372 490 L396 490 M372 490 L380 452 L402 452 M330 538 L312 484 L292 484" {...KONTUR} />
        <path d="M290 572 L420 572" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={350} y={614} anker="middle">
          Reha
        </Etikett>
        <Unterzeile x={350} y={646} anker="middle">
          etwa 3 Wochen
        </Unterzeile>
      </Folge>

      <Pfeil d="M446 512 L508 512" farbe={F.leise} />

      {/* Herzsport: Herz mit Figur */}
      <Folge ab={4.2}>
        <path
          d="M590 478 C576 452 536 456 536 490 C536 524 574 548 590 566 C606 548 644 524 644 490 C644 456 604 452 590 478 Z"
          {...KONTUR}
          fill={F.kupfer}
        />
        <path d="M552 508 L572 508 L582 488 L596 528 L606 508 L630 508" fill="none" stroke={F.creme} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={590} y={614} anker="middle" farbe={F.kupferHell}>
          Herzsport
        </Etikett>
        <Unterzeile x={590} y={646} anker="middle">
          auf Dauer
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
