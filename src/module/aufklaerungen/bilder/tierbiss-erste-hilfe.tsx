import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Erste Hilfe nach einem Biss in drei Schritten: mit Wasser und Seife ausspülen, sauber
// abdecken, am selben Tag ärztlich zeigen. Darunter die Wunden, bei denen es besonders eilt.
// In Bewegung läuft das Wasser, die Schritte erscheinen nacheinander.

export default function TierbissErsteHilfe() {
  return (
    <Zeichnung titel="Erste Hilfe nach einem Biss: Wunde mit Wasser und Seife ausspülen, sauber abdecken und am selben Tag ärztlich zeigen, auch wenn sie klein aussieht. Besonders eilig bei Hand, Fuß, Gesicht, Gelenken, tiefem Katzenbiss, Kindern und Diabetes.">
      <Etikett x={360} y={80} anker="middle">
        Jede Bisswunde zeigen
      </Etikett>
      <Unterzeile x={360} y={112} anker="middle">
        auch wenn sie klein aussieht
      </Unterzeile>

      {/* 1 Ausspülen */}
      <g>
        <path d="M64 196 L150 196 C168 196 174 206 174 222 L174 244 L150 244 L150 222 L64 222 Z" {...KONTUR} fill={F.petrolHell} />
        <path d="M104 196 L104 176 M88 176 L120 176" {...KONTUR} />
        <path d="M162 250 L162 338" stroke={F.petrolHell} strokeWidth="8" strokeLinecap="round" />
        <Fluss d="M162 250 L162 338" farbe={F.creme} breite={6} dauer={0.9} />
        <ellipse cx="140" cy="360" rx="70" ry="26" {...KONTUR} fill={F.creme} />
        <circle cx="162" cy="352" r="7" fill={F.kupfer} />
      </g>

      <Pfeil d="M232 320 L262 320" farbe={F.leise} />

      {/* 2 Abdecken */}
      <Folge ab={1.4}>
        <ellipse cx="360" cy="340" rx="82" ry="32" {...KONTUR} fill={F.creme} />
        <rect x="326" y="300" width="68" height="80" rx="8" {...KONTUR} fill={F.petrolHell} />
        <path d="M326 326 L394 326 M326 354 L394 354" stroke={F.linie} strokeWidth="2" />
      </Folge>

      <Pfeil d="M462 320 L492 320" farbe={F.leise} />

      {/* 3 Zeigen */}
      <Folge ab={2.6}>
        <path d="M526 300 L590 238 L654 300 L654 392 L526 392 Z" {...KONTUR} fill={F.petrol} />
        <path d="M590 316 L590 368 M564 342 L616 342" stroke={F.creme} strokeWidth="12" strokeLinecap="round" />
      </Folge>

      <Etikett x={130} y={450} anker="middle">
        Ausspülen
      </Etikett>
      <Unterzeile x={130} y={480} anker="middle">
        Wasser und Seife
      </Unterzeile>
      <Etikett x={360} y={450} anker="middle">
        Verbinden
      </Etikett>
      <Unterzeile x={360} y={480} anker="middle">
        sauberes Tuch
      </Unterzeile>
      <Etikett x={590} y={450} anker="middle">
        Ärztlich zeigen
      </Etikett>
      <Unterzeile x={590} y={480} anker="middle">
        am selben Tag
      </Unterzeile>

      <Etikett x={360} y={580} anker="middle" farbe={F.kupferHell}>
        Besonders eilig
      </Etikett>
      <Unterzeile x={360} y={614} anker="middle">
        Hand, Fuß, Gesicht, Gelenke
      </Unterzeile>
      <Unterzeile x={360} y={644} anker="middle">
        tiefer Katzenbiss, Kinder, Diabetes
      </Unterzeile>
    </Zeichnung>
  );
}
