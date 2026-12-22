import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Zwei Beispielzeilen des Plans, groß: Wirkstoff, vier Tageszeiten, Grund.
// Die Tageszeiten stehen als Zeichen über den Spalten und werden unten erklärt.

const SPALTEN = [296, 362, 428, 494];
const KOPF = 150;
const ZEILEN = [
  { y: 250, name: 'Ramipril', menge: ['1', '0', '0', '0'], grund: 'Hochdruck' },
  { y: 340, name: 'Metformin', menge: ['1', '0', '1', '0'], grund: 'Zucker' },
];

function Tageszeit({ i }: { i: number }) {
  if (i === 0) {
    // aufgehende Sonne
    return (
      <g stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M-16 10 A16 16 0 0 1 16 10" fill={F.kupferHell} />
        <path d="M-26 10 L26 10 M0 -14 L0 -22 M-17 -6 L-23 -12 M17 -6 L23 -12" />
      </g>
    );
  }
  if (i === 1) {
    return (
      <g stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round">
        <circle cx="0" cy="0" r="11" fill={F.kupferHell} />
        <path d="M0 -18 L0 -25 M0 18 L0 25 M-18 0 L-25 0 M18 0 L25 0 M-13 -13 L-18 -18 M13 -13 L18 -18 M-13 13 L-18 18 M13 13 L18 18" />
      </g>
    );
  }
  if (i === 2) {
    // untergehende Sonne
    return (
      <g stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" fill="none">
        <path d="M-12 10 A12 12 0 0 1 12 10" fill={F.kupfer} />
        <path d="M-26 10 L26 10 M-18 20 L18 20" />
      </g>
    );
  }
  // Mond
  return <path d="M8 -20 A20 20 0 1 0 18 12 A16 16 0 0 1 8 -20 Z" fill={F.leise} />;
}

const LEGENDE = ['morgens', 'mittags', 'abends', 'zur Nacht'];

export default function MedikationsplanLesen() {
  return (
    <Zeichnung titel="So liest man den Medikationsplan: Jede Zeile ist ein Medikament. Vorn steht der Wirkstoff, in der Mitte vier Spalten für morgens, mittags, abends und zur Nacht mit der jeweiligen Menge, rechts der Grund. 1 – 0 – 1 – 0 bedeutet morgens eine und abends eine.">
      <Etikett x={360} y={62} anker="middle">
        Jede Zeile ist ein Medikament
      </Etikett>

      {/* Kopfzeile */}
      <Unterzeile x={52} y={KOPF + 8}>
        Wirkstoff
      </Unterzeile>
      {SPALTEN.map((x, i) => (
        <g key={x} transform={`translate(${x} ${KOPF})`}>
          <Tageszeit i={i} />
        </g>
      ))}
      <Unterzeile x={542} y={KOPF + 8}>
        Grund
      </Unterzeile>

      {ZEILEN.map((z, n) => (
        <Folge key={z.name} ab={0.5 + n * 1.2}>
          <rect x="30" y={z.y - 38} width="660" height="76" rx="10" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
          <Etikett x={52} y={z.y + 9}>
            {z.name}
          </Etikett>
          {SPALTEN.map((x, i) => (
            <g key={x}>
              <rect x={x - 28} y={z.y - 28} width="56" height="56" rx="8" fill={z.menge[i] === '0' ? F.tief : F.kupfer} />
              <text x={x} y={z.y + 12} textAnchor="middle" fontSize="34" fontWeight="700" fill={z.menge[i] === '0' ? F.leise : F.creme}>
                {z.menge[i]}
              </text>
            </g>
          ))}
          <Unterzeile x={542} y={z.y + 8} farbe={F.linie}>
            {z.grund}
          </Unterzeile>
        </Folge>
      ))}

      {/* Erklärung der Zeichen */}
      <Folge ab={3}>
        <line x1="60" y1="440" x2="660" y2="440" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        {LEGENDE.map((wort, i) => {
          const x = i % 2 === 0 ? 110 : 410;
          const y = i < 2 ? 520 : 620;
          return (
            <g key={wort}>
              <g transform={`translate(${x} ${y})`}>
                <Tageszeit i={i} />
              </g>
              <Etikett x={x + 50} y={y + 10}>
                {wort}
              </Etikett>
            </g>
          );
        })}
      </Folge>
    </Zeichnung>
  );
}
