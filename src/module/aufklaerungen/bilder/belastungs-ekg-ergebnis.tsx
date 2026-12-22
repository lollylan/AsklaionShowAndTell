import { Etikett, F, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Drei EKG-Streifen untereinander: in Ruhe, unter Belastung unauffällig (nur schneller) und
// unter Belastung auffällig (die Strecke nach der Zacke sinkt ab). In Bewegung zeichnen sich
// die Streifen nacheinander.

/** Ein Herzschlag ab (x, y), Breite b; `senkung` drückt die Strecke nach der Zacke nach unten. */
function schlag(x: number, y: number, b: number, senkung = 0): string {
  const p = (f: number, dy = 0) => `${Math.round(x + f * b)} ${y + dy}`;
  return [
    `L${p(0.1)}`,
    `Q${p(0.17, -16)} ${p(0.24)}`,
    `L${p(0.32)}`,
    `L${p(0.36, 10)}`,
    `L${p(0.42, -62)}`,
    `L${p(0.48, Math.max(22, senkung + 10))}`,
    `L${p(0.52, senkung)}`,
    `L${p(0.64, senkung)}`,
    `Q${p(0.74, -26)} ${p(0.84)}`,
    `L${p(1)}`,
  ].join(' ');
}

function streifen(y: number, anzahl: number, senkung = 0): string {
  const b = 600 / anzahl;
  let d = `M60 ${y}`;
  for (let i = 0; i < anzahl; i++) d += ' ' + schlag(60 + i * b, y, b, senkung);
  return d;
}

function Papier({ y }: { y: number }) {
  return <rect x="50" y={y - 84} width="620" height="124" rx="12" fill={F.tief} stroke={F.leise} strokeWidth="2" />;
}

export default function BelastungsEkgErgebnis() {
  return (
    <Zeichnung titel="Drei EKG-Streifen: in Ruhe schlägt das Herz langsam, unter Belastung schneller mit gleicher Form. Im dritten Streifen sinkt die Strecke nach der Zacke ab, ein Hinweis auf zu wenig Blut für den Herzmuskel.">
      <Etikett x={50} y={52}>
        In Ruhe
      </Etikett>
      <Papier y={150} />
      <Wachsen d={streifen(150, 3)} farbe={F.linie} breite={4} dauer={2} ab={0.3} />

      <Etikett x={50} y={258}>
        Unter Belastung: schneller, gleiche Form
      </Etikett>
      <Papier y={356} />
      <Wachsen d={streifen(356, 5)} farbe={F.linie} breite={4} dauer={2} ab={2.4} />

      <Etikett x={50} y={464} farbe={F.kupferHell}>
        Auffällig: die Strecke sinkt ab
      </Etikett>
      <Papier y={562} />
      <path d="M60 562 L660 562" stroke={F.leise} strokeWidth="1.5" strokeDasharray="6 8" />
      <Wachsen d={streifen(562, 5, 14)} farbe={F.kupferHell} breite={4} dauer={2} ab={4.5} />
      <Zeiger von={[400, 660]} nach={[370, 579]} />
      <Unterzeile x={360} y={690} anker="middle">
        Hinweis: Der Herzmuskel bekommt zu wenig Blut
      </Unterzeile>
    </Zeichnung>
  );
}
