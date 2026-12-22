import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Die fünf Heilmittelbereiche untereinander, jeder mit einem kleinen Zeichen.

const X = 110;
const OBEN = 190;
const ABSTAND = 108;

const BEREICHE = [
  { titel: 'Physiotherapie', zeile: 'Krankengymnastik, Lymphdrainage' },
  { titel: 'Ergotherapie', zeile: 'Hand, Alltag, Gedächtnis' },
  { titel: 'Logopädie', zeile: 'Stimme, Sprechen, Schlucken' },
  { titel: 'Podologie', zeile: 'medizinische Fußbehandlung' },
  { titel: 'Ernährungstherapie', zeile: 'bei wenigen Erkrankungen' },
];

function Zeichen({ i }: { i: number }) {
  if (i === 0) {
    // Figur mit gehobenen Armen
    return (
      <g {...KONTUR}>
        <circle cx="0" cy="-18" r="7" fill={F.linie} />
        <path d="M0 -10 L0 10 M-18 -16 L0 -2 L18 -16 M-12 26 L0 10 L12 26" />
      </g>
    );
  }
  if (i === 1) {
    // Hand
    return (
      <g {...KONTUR}>
        <path d="M-14 22 L-14 -2 M-14 -2 L-14 -16 M-5 -2 L-5 -22 M4 -2 L4 -22 M13 0 L13 -16 M-14 22 Q0 30 13 22 L13 0 M13 10 L24 0" />
      </g>
    );
  }
  if (i === 2) {
    // Sprechblase
    return (
      <g {...KONTUR}>
        <path d="M-22 -18 L22 -18 Q28 -18 28 -12 L28 6 Q28 12 22 12 L-4 12 L-16 24 L-14 12 L-22 12 Q-28 12 -28 6 L-28 -12 Q-28 -18 -22 -18 Z" />
        <path d="M-14 -4 L14 -4" />
      </g>
    );
  }
  if (i === 3) {
    // Fuß von der Seite
    return (
      <g {...KONTUR}>
        <path d="M-12 -24 L-12 4 Q-14 18 0 18 L22 18 Q30 18 26 10 Q14 2 6 -4 L6 -24" />
      </g>
    );
  }
  // Apfel
  return (
    <g {...KONTUR}>
      <path d="M0 -8 C-10 -18 -26 -10 -24 6 C-22 22 -8 28 0 22 C8 28 22 22 24 6 C26 -10 10 -18 0 -8 Z" />
      <path d="M0 -8 Q2 -20 10 -24" />
    </g>
  );
}

export default function Heilmittelverordnung() {
  return (
    <Zeichnung titel="Die fünf Heilmittelbereiche: Physiotherapie, Ergotherapie, Logopädie für Stimme, Sprechen und Schlucken, Podologie als medizinische Fußbehandlung und Ernährungstherapie. Alle gibt es nur mit ärztlicher Verordnung.">
      <Etikett x={360} y={70} anker="middle">
        Heilmittel sind Behandlungen
      </Etikett>
      <Unterzeile x={360} y={104} anker="middle">
        immer mit ärztlicher Verordnung
      </Unterzeile>

      {BEREICHE.map((b, i) => {
        const y = OBEN + i * ABSTAND;
        return (
          <Folge key={b.titel} ab={0.4 + i * 0.7}>
            <circle cx={X} cy={y} r="42" fill={i === 0 ? F.petrolHell : F.petrol} stroke={F.linie} strokeWidth="4" />
            <g transform={`translate(${X} ${y})`}>
              <Zeichen i={i} />
            </g>
            <Etikett x={X + 72} y={y - 4}>
              {b.titel}
            </Etikett>
            <Unterzeile x={X + 72} y={y + 28}>
              {b.zeile}
            </Unterzeile>
          </Folge>
        );
      })}
    </Zeichnung>
  );
}
