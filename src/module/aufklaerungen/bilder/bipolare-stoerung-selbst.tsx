import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';

// Stimmungstagebuch über eine Woche: oben die Stimmung als Punkte, unten der Schlaf als
// Balken. An den letzten drei Tagen wird der Schlaf kürzer und die Stimmung steigt – das
// Frühwarnzeichen. In Bewegung erscheinen die Tage nacheinander.

const TAGE = [
  { stimmung: 250, schlaf: 120 },
  { stimmung: 256, schlaf: 126 },
  { stimmung: 246, schlaf: 116 },
  { stimmung: 250, schlaf: 122 },
  { stimmung: 226, schlaf: 90 },
  { stimmung: 198, schlaf: 62 },
  { stimmung: 170, schlaf: 40 },
];
const X = (i: number) => 130 + i * 80;
const BODEN = 550;

export default function BipolareStoerungSelbst() {
  return (
    <Zeichnung
      titel="Stimmungstagebuch über sieben Tage: An den ersten vier Tagen sind Stimmung und Schlaf gleichmäßig. An den letzten drei Tagen wird der Schlaf immer kürzer und die Stimmung steigt. Das ist ein Frühwarnzeichen für ein Hoch."
    >
      <Etikett x={70} y={70}>
        Stimmungstagebuch
      </Etikett>

      <Unterzeile x={70} y={130}>
        Stimmung
      </Unterzeile>
      <line x1="100" y1="250" x2="640" y2="250" stroke={F.leise} strokeWidth="2" strokeDasharray="4 8" />
      <Unterzeile x={70} y={392}>
        Schlaf
      </Unterzeile>
      <line x1="100" y1={BODEN} x2="640" y2={BODEN} stroke={F.leise} strokeWidth="3" strokeLinecap="round" />

      {TAGE.map((t, i) => {
        const warn = i >= 4;
        return (
          <Folge key={i} ab={0.5 + i * 0.6}>
            {i > 0 && (
              <line
                x1={X(i - 1)}
                y1={TAGE[i - 1].stimmung}
                x2={X(i)}
                y2={t.stimmung}
                stroke={warn ? F.kupfer : F.linie}
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
            <circle cx={X(i)} cy={t.stimmung} r="11" fill={warn ? F.kupferHell : F.linie} />
            <rect
              x={X(i) - 22}
              y={BODEN - t.schlaf}
              width="44"
              height={t.schlaf}
              rx="6"
              fill={warn ? F.kupfer : F.petrolHell}
            />
          </Folge>
        );
      })}

      <Folge ab={5} von={0}>
        <rect x="410" y="146" width="240" height="424" rx="16" fill="none" stroke={F.kupferHell} strokeWidth="3" strokeDasharray="10 10" />
        <Etikett x={360} y={628} anker="middle" farbe={F.kupferHell}>
          Frühwarnzeichen
        </Etikett>
        <Unterzeile x={360} y={660} anker="middle">
          weniger Schlaf, mehr Antrieb: jetzt melden
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
