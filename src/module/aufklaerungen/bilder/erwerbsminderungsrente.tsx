import { Etikett, F, Folge, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const LINKS = 60;
const STUNDE = 75;
const ZEILEN = [
  { farbe: F.kupfer, text: 'Unter 3 Stunden: volle Rente' },
  { farbe: F.kupferHell, text: '3 bis unter 6 Stunden: halbe Rente' },
  { farbe: F.petrolHell, text: 'Ab 6 Stunden: keine Rente' },
];

/** Stundenbalken von 0 bis 8 Stunden Arbeit am Tag mit den Grenzen bei 3 und 6 Stunden. */
export default function Erwerbsminderungsrente() {
  return (
    <Zeichnung titel="Balken mit den Arbeitsstunden pro Tag: Wer auf Dauer weniger als drei Stunden arbeiten kann, bekommt die volle Erwerbsminderungsrente, bei drei bis unter sechs Stunden die halbe, ab sechs Stunden keine">
      <Etikett x={LINKS} y={80}>
        Wie viel Arbeit am Tag geht noch?
      </Etikett>
      <Unterzeile x={LINKS} y={112}>
        auf Dauer und in irgendeiner Arbeit
      </Unterzeile>

      <rect x={LINKS} y={200} width={3 * STUNDE} height={84} fill={F.kupfer} />
      <rect x={LINKS + 3 * STUNDE} y={200} width={3 * STUNDE} height={84} fill={F.kupferHell} />
      <rect x={LINKS + 6 * STUNDE} y={200} width={2 * STUNDE} height={84} fill={F.petrolHell} />
      <rect x={LINKS} y={200} width={8 * STUNDE} height={84} rx="10" fill="none" stroke={F.linie} strokeWidth="4" />
      {[3, 6].map((h) => (
        <g key={h}>
          <line
            x1={LINKS + h * STUNDE}
            y1={186}
            x2={LINKS + h * STUNDE}
            y2={298}
            stroke={F.linie}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <Etikett x={LINKS + h * STUNDE} y={172} anker="middle">
            {h} Std.
          </Etikett>
        </g>
      ))}
      <Wachsen d={`M${LINKS} 322 L${LINKS + 8 * STUNDE} 322`} farbe={F.leise} breite={6} dauer={2.4} />

      {ZEILEN.map((z, i) => (
        <Folge key={z.text} ab={0.8 + i * 1}>
          <rect
            x={LINKS}
            y={388 + i * 84}
            width={44}
            height={44}
            rx="10"
            fill={z.farbe}
            stroke={F.linie}
            strokeWidth="4"
          />
          <Etikett x={LINKS + 66} y={420 + i * 84}>
            {z.text}
          </Etikett>
        </Folge>
      ))}
    </Zeichnung>
  );
}
