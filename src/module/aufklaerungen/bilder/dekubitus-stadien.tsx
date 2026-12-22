import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Die vier Stadien als Schnitte durch Haut, Fett, Muskel und Knochen: erst nur eine Rötung,
// die beim Fingerdruck rot bleibt, dann eine flache offene Stelle, dann eine Wunde bis ins Fett,
// zuletzt bis auf Muskel und Knochen. In Bewegung erscheinen die Stadien nacheinander.

const B = 150;
const OBEN = 250;
const SCHICHTEN: [number, string][] = [
  [30, F.petrolHell],
  [60, F.petrol],
  [60, F.petrolDunkel],
  [30, F.creme],
];
const TEXTE: [string, string][] = [
  ['Rötung', 'Haut noch heil'],
  ['Hautblase', 'flach offen'],
  ['Tief', 'bis ins Fett'],
  ['Sehr tief', 'bis zum Knochen'],
];
/** Tiefe des Kraters je Stadium (0 = nur Rötung). */
const TIEFE = [0, 26, 84, 150];
const WEITE = [0, 36, 46, 54];

export default function DekubitusStadien() {
  return (
    <Zeichnung
      spiegelbar
      titel="Vier Stadien des Druckgeschwürs als Schnitt durch Haut, Fett, Muskel und Knochen. Stadium eins: Rötung, die beim Fingerdruck rot bleibt, die Haut ist noch heil. Stadium zwei: Blase oder flache offene Stelle. Stadium drei: tiefe Wunde bis ins Fettgewebe. Stadium vier: Wunde bis auf Muskel und Knochen."
    >
      <Etikett x={360} y={70} anker="middle">
        Fingertest
      </Etikett>
      <Unterzeile x={360} y={104} anker="middle">
        Bleibt die Rötung beim Drücken rot?
      </Unterzeile>

      {TEXTE.map(([titel, zusatz], i) => {
        const x = 30 + i * 170;
        const cx = x + B / 2;
        let y = OBEN;
        return (
          <Folge key={titel} ab={0.6 + i * 1.1}>
            <circle cx={cx} cy={190} r="24" fill={i === 0 ? F.petrolHell : F.kupfer} stroke={F.linie} strokeWidth="3" />
            <text x={cx} y={199} textAnchor="middle" fontSize="26" fontWeight="700" fill={F.linie} className="zeichnung__aufrecht">
              {i + 1}
            </text>
            {SCHICHTEN.map(([h, farbe]) => {
              const r = <rect key={farbe} x={x} y={y} width={B} height={h} fill={farbe} />;
              y += h;
              return r;
            })}
            {i === 0 ? (
              <rect x={cx - 44} y={OBEN} width="88" height="12" rx="6" fill={F.kupfer} />
            ) : (
              <path
                d={`M${cx - WEITE[i]} ${OBEN} C${cx - WEITE[i] + 8} ${OBEN + TIEFE[i]} ${cx + WEITE[i] - 8} ${OBEN + TIEFE[i]} ${cx + WEITE[i]} ${OBEN} Z`}
                fill={F.tief}
                stroke={F.kupferHell}
                strokeWidth="4"
                strokeLinejoin="round"
              />
            )}
            <path d={i === 0 ? `M${x} ${OBEN} L${x + B} ${OBEN}` : `M${x} ${OBEN} L${cx - WEITE[i]} ${OBEN} M${cx + WEITE[i]} ${OBEN} L${x + B} ${OBEN}`} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
            <Etikett x={cx} y={486} anker="middle" farbe={i === 0 ? F.linie : F.kupferHell}>
              {titel}
            </Etikett>
            <Unterzeile x={cx} y={518} anker="middle">
              {zusatz}
            </Unterzeile>
          </Folge>
        );
      })}

      <path d="M60 570 L660 570" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />
      <Unterzeile x={360} y={620} anker="middle" farbe={F.linie}>
        Schichten von oben: Haut, Fett, Muskel, Knochen
      </Unterzeile>
      <Etikett x={360} y={668} anker="middle" farbe={F.kupferHell}>
        Je früher erkannt, desto besser
      </Etikett>
    </Zeichnung>
  );
}
