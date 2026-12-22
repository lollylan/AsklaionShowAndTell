import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Waage mit zwei Schalen: links, was hineinkommt (Essen), rechts, was der Körper verbraucht oder
// verliert. Ist links zu wenig oder rechts zu viel, sinkt das Gewicht.
// In Bewegung erscheinen erst die Gründe links, dann die rechts, zuletzt die Folge.

export default function UngewollterGewichtsverlustBilanz() {
  return (
    <Zeichnung titel="Eine Waage aus dem Gleichgewicht. Linke Schale, zu wenig hinein: kein Appetit, Zähne und Schlucken, Seele und Medikamente. Rechte Schale, zu viel hinaus: Schilddrüse und Zucker, der Darm nimmt nicht auf, Entzündung oder Tumor. In beiden Fällen sinkt das Gewicht.">
      {/* Ständer und Balken */}
      <path d="M360 318 L322 540 L398 540 Z" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M250 540 L470 540" {...KONTUR} strokeWidth={6} />
      <path d="M150 270 L570 366" {...KONTUR} strokeWidth={8} />
      <circle cx="360" cy="318" r="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />

      {/* linke Schale: wenig Essen */}
      <path d="M150 270 L104 380 M150 270 L196 380" {...KONTUR} strokeWidth={3} />
      <path d="M92 380 Q150 430 208 380 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="150" cy="366" r="13" fill={F.creme} stroke={F.linie} strokeWidth="3" />

      {/* rechte Schale: hoher Verbrauch */}
      <path d="M570 366 L524 476 M570 366 L616 476" {...KONTUR} strokeWidth={3} />
      <path d="M512 476 Q570 526 628 476 Z" fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d="M570 476 C540 476 534 446 550 426 C552 440 562 440 562 428 C562 410 574 400 578 388 C596 408 610 430 604 452 C600 468 588 476 570 476 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />

      <Folge ab={0.4}>
        <Etikett x={40} y={86}>
          Zu wenig hinein
        </Etikett>
        <Unterzeile x={40} y={122}>
          kein Appetit
        </Unterzeile>
        <Unterzeile x={40} y={152}>
          Zähne, Schlucken
        </Unterzeile>
        <Unterzeile x={40} y={182}>
          Seele, Medikamente
        </Unterzeile>
      </Folge>

      <Folge ab={1.8}>
        <Etikett x={680} y={86} anker="end" farbe={F.kupferHell}>
          Zu viel hinaus
        </Etikett>
        <Unterzeile x={680} y={122} anker="end">
          Schilddrüse, Zucker
        </Unterzeile>
        <Unterzeile x={680} y={152} anker="end">
          Darm nimmt nicht auf
        </Unterzeile>
        <Unterzeile x={680} y={182} anker="end">
          Entzündung, Tumor
        </Unterzeile>
      </Folge>

      <Folge ab={3.2}>
        <Etikett x={360} y={612} anker="middle" farbe={F.kupferHell}>
          Das Gewicht sinkt
        </Etikett>
        <Pfeil d="M360 632 L360 692" farbe={F.kupferHell} breite={7} />
      </Folge>
    </Zeichnung>
  );
}
