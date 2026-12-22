import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Die Abklärung in fünf Schritten untereinander: wiegen, Gespräch und Untersuchung, Blut und
// Urin, Ultraschall und Vorsorge, gezielt weiter oder Kontrolle.
// In Bewegung erscheinen die Schritte nacheinander von oben nach unten.

const SCHRITTE: { titel: string; zeile: string }[] = [
  { titel: 'Wiegen', zeile: 'mit früheren Werten vergleichen' },
  { titel: 'Gespräch, Untersuchung', zeile: 'Appetit, Verdauung, Stimmung, Mittel' },
  { titel: 'Blut und Urin', zeile: 'Entzündung, Zucker, Schilddrüse' },
  { titel: 'Ultraschall, Vorsorge', zeile: 'Bauch; fehlende Krebsvorsorge' },
  { titel: 'Gezielt weiter', zeile: 'oder Kontrolle nach einiger Zeit' },
];

export default function UngewollterGewichtsverlustAbklaerung() {
  return (
    <Zeichnung titel="Die Abklärung in fünf Schritten: erstens wiegen und mit früheren Werten vergleichen, zweitens Gespräch und Untersuchung, drittens Blut und Urin, viertens Ultraschall und ausstehende Krebsvorsorge, fünftens gezielt weiter untersuchen oder nach einiger Zeit kontrollieren.">
      <path d="M100 96 L100 624" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      {SCHRITTE.map((s, i) => {
        const y = 96 + i * 132;
        const letzter = i === SCHRITTE.length - 1;
        return (
          <Folge key={s.titel} ab={0.3 + i * 1.1}>
            <circle cx="100" cy={y} r="36" fill={letzter ? F.kupfer : F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
            <text x="100" y={y + 10} textAnchor="middle" fontSize="28" fontWeight="700" fill={F.linie}>
              {i + 1}
            </text>
            <Etikett x={164} y={y - 4} farbe={letzter ? F.kupferHell : F.linie}>
              {s.titel}
            </Etikett>
            <Unterzeile x={164} y={y + 28}>
              {s.zeile}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
