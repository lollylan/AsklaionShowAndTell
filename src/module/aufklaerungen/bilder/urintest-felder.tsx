import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Teststreifen mit sechs Feldern und was sie anzeigen. Leukozyten und Nitrit sind in Kupfer
// hervorgehoben: zusammen sprechen sie für eine Blasenentzündung.

const FELDER: { name: string; sagt: string; farbe: string; wichtig?: boolean }[] = [
  { name: 'Leukozyten', sagt: 'Entzündung', farbe: F.kupfer, wichtig: true },
  { name: 'Nitrit', sagt: 'Bakterien', farbe: F.kupferHell, wichtig: true },
  { name: 'Blut', sagt: 'Entzündung, Stein, Periode', farbe: F.petrolHell },
  { name: 'Eiweiß', sagt: 'Niere belastet?', farbe: F.leise },
  { name: 'Zucker', sagt: 'Blutzucker hoch?', farbe: F.petrolHell },
  { name: 'Ketone', sagt: 'Körper verbrennt Fett', farbe: F.leise },
];

const OBEN = 70;
const SCHRITT = 100;

export default function UrintestFelder() {
  return (
    <Zeichnung titel="Urinteststreifen mit sechs Feldern: Leukozyten zeigen eine Entzündung, Nitrit zeigt Bakterien, dazu Felder für Blut, Eiweiß, Zucker und Ketone. Leukozyten und Nitrit zusammen sprechen für eine Blasenentzündung.">
      <rect x="80" y="36" width="76" height="660" rx="10" {...KONTUR} fill={F.creme} />
      {FELDER.map((feld, i) => {
        const y = OBEN + i * SCHRITT;
        return (
          <Folge key={feld.name} ab={0.4 + i * 0.5} von={0.3} dauer={0.6}>
            <rect x="92" y={y} width="52" height="64" rx="6" fill={feld.farbe} stroke={F.tief} strokeWidth="2" />
            <path d={`M156 ${y + 32} L196 ${y + 32}`} stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
            <Etikett x={212} y={y + 28} farbe={feld.wichtig ? F.kupferHell : F.linie}>
              {feld.name}
            </Etikett>
            <Unterzeile x={212} y={y + 58}>
              {feld.sagt}
            </Unterzeile>
          </Folge>
        );
      })}
      {/* Klammer um die ersten beiden Felder */}
      <Folge ab={3.6}>
        <path d="M400 84 L424 84 L424 222 L400 222" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <Etikett x={442} y={146} farbe={F.kupferHell}>
          zusammen:
        </Etikett>
        <Unterzeile x={442} y={176} farbe={F.linie}>
          Blasenentzündung
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
