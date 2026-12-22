import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Kopf und Hals von vorn: Ein Infekt im Rachen lässt die Lymphknoten am Hals anschwellen.
// Darunter zwei Balken: Der Infekt ist nach kurzer Zeit vorbei, der Knoten braucht länger.
// In Bewegung wandert der Reiz vom Rachen zu den Knoten, dann wachsen die beiden Balken.

export default function GeschwolleneLymphknotenInfekt() {
  return (
    <Zeichnung titel="Kopf und Hals von vorn. Im Rachen sitzt ein Infekt, an beiden Halsseiten ist je ein Lymphknoten geschwollen: weich, verschieblich, beim Drücken schmerzhaft. Unten zwei Balken: Der Infekt ist kurz, der Knoten bleibt oft noch einige Wochen geschwollen.">
      {/* Schultern, Hals, Kopf */}
      <path d="M178 392 L70 430 Q50 438 50 460 L50 490 L390 490 L390 460 Q390 438 370 430 L262 392 Z" {...KONTUR} fill={F.petrolDunkel} />
      <rect x="178" y="290" width="84" height="110" fill={F.petrol} />
      <path d="M178 296 L178 392 M262 296 L262 392" {...KONTUR} />
      <ellipse cx="220" cy="180" rx="100" ry="122" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d="M176 150 Q188 140 200 150 M240 150 Q252 140 264 150" {...KONTUR} strokeWidth={3} />

      {/* Infekt im Rachen */}
      <ellipse cx="220" cy="244" rx="30" ry="17" fill={F.tief} stroke={F.linie} strokeWidth="3" />
      <ellipse cx="220" cy="246" rx="15" ry="9" fill={F.kupfer} />

      {/* Weg zu den Knoten */}
      <Wachsen d="M206 258 C190 280 186 300 190 318" farbe={F.kupferHell} breite={4} dauer={1.2} ab={0.6} />
      <Wachsen d="M234 258 C250 280 254 300 250 318" farbe={F.kupferHell} breite={4} dauer={1.2} ab={0.6} />

      {/* geschwollene Lymphknoten */}
      <Folge ab={1.6} von={0.25}>
        <ellipse cx="188" cy="338" rx="20" ry="15" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="252" cy="338" rx="20" ry="15" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      <Etikett x={430} y={226} farbe={F.kupferHell}>
        Infekt in der Nähe
      </Etikett>
      <Unterzeile x={430} y={256}>
        Hals, Mandeln, Zähne
      </Unterzeile>
      <Zeiger von={[424, 218]} nach={[240, 244]} />

      <Folge ab={1.8}>
        <Etikett x={430} y={346} farbe={F.kupferHell}>
          Knoten schwillt an
        </Etikett>
        <Unterzeile x={430} y={376}>
          weich, verschieblich,
        </Unterzeile>
        <Unterzeile x={430} y={404}>
          tut beim Drücken weh
        </Unterzeile>
        <Zeiger von={[424, 338]} nach={[276, 338]} />
      </Folge>

      {/* Dauer */}
      <Folge ab={3}>
        <Unterzeile x={60} y={574}>
          Infekt
        </Unterzeile>
        <Unterzeile x={60} y={634}>
          Knoten
        </Unterzeile>
        <path d="M180 664 L668 664" stroke={F.leise} strokeWidth="3" strokeLinecap="round" markerEnd="url(#pfeilspitze)" />
        <Unterzeile x={668} y={700} anker="end">
          einige Wochen
        </Unterzeile>
      </Folge>
      <Wachsen d="M180 566 L330 566" farbe={F.kupfer} breite={20} dauer={1.2} ab={3.2} />
      <Wachsen d="M180 626 L630 626" farbe={F.kupferHell} breite={20} dauer={3} ab={3.2} />
    </Zeichnung>
  );
}
