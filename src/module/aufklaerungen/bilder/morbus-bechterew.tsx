import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Wirbelsäule von vorn, links gesund, rechts mit Morbus Bechterew: Die Entzündung beginnt an den
// Gelenken zwischen Kreuzbein und Becken (Kupfer), später wachsen Knochenbrücken über die
// Bandscheiben. In Bewegung erscheinen die Brücken von unten nach oben.

const WIRBEL = [150, 228, 306, 384]; // Oberkanten der vier Wirbel
const HOEHE = 56;
const BREITE = 112;

function Saeule({ x, krank = false }: { x: number; krank?: boolean }) {
  return (
    <g>
      {/* Bandscheiben */}
      {WIRBEL.map((y) => (
        <rect key={`b${y}`} x={x - 46} y={y + HOEHE} width="92" height="22" rx="8" fill={F.petrolHell} />
      ))}
      {/* Wirbelkörper */}
      {WIRBEL.map((y) => (
        <rect key={y} x={x - BREITE / 2} y={y} width={BREITE} height={HOEHE} rx="12" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      ))}
      {/* Kreuzbein und Beckenschaufeln */}
      <path d={`M${x - 58} 462 L${x + 58} 462 L${x + 22} 580 Q${x} 596 ${x - 22} 580 Z`} fill={F.creme} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${x - 70} 470 Q${x - 150} 452 ${x - 132} 540 Q${x - 110} 590 ${x - 40} 584 Z`} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <path d={`M${x + 70} 470 Q${x + 150} 452 ${x + 132} 540 Q${x + 110} 590 ${x + 40} 584 Z`} fill={F.petrol} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {krank && (
        <g>
          <path d={`M${x - 64} 468 L${x - 32} 580`} stroke={F.kupfer} strokeWidth="12" strokeLinecap="round" />
          <path d={`M${x + 64} 468 L${x + 32} 580`} stroke={F.kupfer} strokeWidth="12" strokeLinecap="round" />
          {[...WIRBEL].reverse().map((y, i) => (
            <Folge key={`k${y}`} ab={1 + i * 0.8} von={0}>
              <path d={`M${x - 54} ${y + HOEHE - 8} Q${x - 68} ${y + HOEHE + 11} ${x - 54} ${y + HOEHE + 30}`} fill="none" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
              <path d={`M${x + 54} ${y + HOEHE - 8} Q${x + 68} ${y + HOEHE + 11} ${x + 54} ${y + HOEHE + 30}`} fill="none" stroke={F.kupfer} strokeWidth="10" strokeLinecap="round" />
            </Folge>
          ))}
        </g>
      )}
    </g>
  );
}

export default function MorbusBechterew() {
  return (
    <Zeichnung titel="Zwei Wirbelsäulen von vorn. Links gesund mit Bandscheiben zwischen den Wirbeln. Rechts mit Morbus Bechterew: Die Gelenke zwischen Kreuzbein und Becken sind entzündet, und Knochenbrücken verbinden die Wirbel miteinander.">
      <Etikett x={190} y={80} anker="middle">
        Gesund
      </Etikett>
      <Etikett x={530} y={80} anker="middle" farbe={F.kupferHell}>
        Morbus Bechterew
      </Etikett>
      <Saeule x={190} />
      <Saeule x={530} krank />

      <Unterzeile x={360} y={263} anker="middle">
        Bandscheibe
      </Unterzeile>
      <Zeiger von={[296, 268]} nach={[232, 295]} />

      <Unterzeile x={360} y={352} anker="middle" farbe={F.kupferHell}>
        Knochenbrücke
      </Unterzeile>
      <Zeiger von={[432, 357]} nach={[470, 373]} />

      <Etikett x={360} y={650} anker="middle" farbe={F.kupferHell}>
        Beginn am Kreuz-Darmbein-Gelenk
      </Etikett>
      <Unterzeile x={360} y={682} anker="middle">
        später kann die Wirbelsäule versteifen
      </Unterzeile>
      <Zeiger von={[500, 622]} nach={[492, 560]} />
    </Zeichnung>
  );
}
