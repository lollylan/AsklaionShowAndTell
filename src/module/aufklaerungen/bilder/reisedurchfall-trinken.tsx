import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Trinklösung zum Selbermischen: Zucker, Salz und Orangensaft kommen in einen Liter Wasser.
// In Bewegung erscheinen die drei Zutaten nacheinander und fließen in den Krug.

const REIHEN = [200, 330, 460];

function Loeffel({ y, haufen }: { y: number; haufen: number }) {
  return (
    <g>
      <path d={`M150 ${y + 6} L196 ${y - 14}`} stroke={F.linie} strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="116" cy={y + 12} rx="38" ry="14" {...KONTUR} fill={F.petrol} />
      <path d={`M${116 - haufen} ${y + 8} Q116 ${y - haufen * 0.9} ${116 + haufen} ${y + 8} Z`} fill={F.creme} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

export default function ReisedurchfallTrinken() {
  const [a, b, c] = REIHEN;
  return (
    <Zeichnung titel="Trinklösung zum Selbermischen: In einen Liter abgekochtes oder abgefülltes Wasser kommen vier Teelöffel Zucker, ein dreiviertel Teelöffel Salz und ein Glas Orangensaft. Getrunken wird in kleinen Schlucken und reichlich.">
      <Etikett x={360} y={84} anker="middle">
        Trinklösung selbst mischen
      </Etikett>

      {/* Krug */}
      <path d="M468 190 L652 190 L636 520 L484 520 Z" fill={F.tief} />
      <path d="M472 260 L648 260 L636 520 L484 520 Z" fill={F.petrolHell} />
      <path d="M468 190 L652 190 L636 520 L484 520 Z" {...KONTUR} />
      <path d="M650 240 C706 244 704 360 644 366" {...KONTUR} strokeWidth="8" />
      <Etikett x={560} y={410} anker="middle">
        1 Liter
      </Etikett>
      <Unterzeile x={560} y={442} anker="middle" farbe={F.linie}>
        Wasser
      </Unterzeile>
      <Unterzeile x={560} y={560} anker="middle">
        abgekocht oder
      </Unterzeile>
      <Unterzeile x={560} y={588} anker="middle">
        aus der Flasche
      </Unterzeile>

      <Folge ab={0.5}>
        <Loeffel y={a} haufen={26} />
        <Etikett x={220} y={a}>
          Zucker
        </Etikett>
        <Unterzeile x={220} y={a + 30}>
          4 Teelöffel
        </Unterzeile>
        <Pfeil d={`M380 ${a} C420 ${a} 430 ${a + 60} 462 ${a + 70}`} farbe={F.leise} breite={4} />
      </Folge>
      <Fluss d={`M380 ${a} C420 ${a} 430 ${a + 60} 462 ${a + 70}`} farbe={F.creme} ab={0.5} />

      <Folge ab={1.9}>
        <Loeffel y={b} haufen={14} />
        <Etikett x={220} y={b}>
          Salz
        </Etikett>
        <Unterzeile x={220} y={b + 30}>
          ¾ Teelöffel
        </Unterzeile>
        <Pfeil d={`M380 ${b} L462 ${b}`} farbe={F.leise} breite={4} />
      </Folge>
      <Fluss d={`M380 ${b} L462 ${b}`} farbe={F.creme} ab={1.9} />

      <Folge ab={3.3}>
        <path d={`M82 ${c - 34} L150 ${c - 34} L142 ${c + 40} L90 ${c + 40} Z`} fill={F.tief} />
        <path d={`M85 ${c - 12} L147 ${c - 12} L142 ${c + 40} L90 ${c + 40} Z`} fill={F.kupferHell} />
        <path d={`M82 ${c - 34} L150 ${c - 34} L142 ${c + 40} L90 ${c + 40} Z`} {...KONTUR} />
        <Etikett x={220} y={c}>
          Orangensaft
        </Etikett>
        <Unterzeile x={220} y={c + 30}>
          1 Glas
        </Unterzeile>
        <Pfeil d={`M420 ${c} C444 ${c} 440 ${c - 50} 466 ${c - 56}`} farbe={F.leise} breite={4} />
      </Folge>
      <Fluss d={`M420 ${c} C444 ${c} 440 ${c - 50} 466 ${c - 56}`} farbe={F.kupferHell} ab={3.3} />

      <Folge ab={4.8}>
        <Etikett x={360} y={648} anker="middle" farbe={F.kupferHell}>
          In kleinen Schlucken, reichlich
        </Etikett>
        <Unterzeile x={360} y={680} anker="middle">
          einfacher: fertige Beutel aus der Apotheke
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
