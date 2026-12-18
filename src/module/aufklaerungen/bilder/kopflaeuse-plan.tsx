import { Etikett, F, Folge, Unterzeile, Zeichnung } from './bausteine';
import { Kamm } from './haut-infekte-teile';

const X0 = 36;
const SCHRITT = 38.7;
const ZELLE = 34;
const Y = 310;
const mitte = (tag: number) => X0 + (tag - 1) * SCHRITT + ZELLE / 2;

const MITTEL = [1, 9];
const KAEMMEN = [1, 5, 9, 13];
const ZEITPUNKT: Record<number, number> = { 1: 0.6, 5: 1.4, 9: 2.2, 13: 3.0, 17: 3.8 };

function Flasche() {
  return (
    <g>
      <rect x="-14" y="-22" width="28" height="44" rx="7" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      <rect x="-7" y="-34" width="14" height="12" rx="2" fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
    </g>
  );
}

function Lupe() {
  return (
    <g>
      <circle cx="-4" cy="-4" r="14" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <path d="M7 7 L20 20" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function farbe(tag: number) {
  if (MITTEL.includes(tag)) return F.kupfer;
  if (KAEMMEN.includes(tag)) return F.petrolHell;
  if (tag === 17) return F.creme;
  return F.petrolDunkel;
}

/** Behandlungsplan nach RKI: Läusemittel an Tag 1 und 8 bis 10, nass auskämmen an Tag 1, 5, 9, 13, Kontrolle an Tag 17. */
export default function KopflaeusePlan() {
  return (
    <Zeichnung
      spiegelbar
      titel="Ein Kalender mit siebzehn Tagen. An Tag 1 und an Tag 9 (möglich ist Tag 8, 9 oder 10) kommt das Läusemittel ins Haar. An Tag 1, 5, 9 und 13 werden die Haare nass ausgekämmt. An Tag 17 wird zur Kontrolle noch einmal gekämmt"
    >
      {/* Spielraum Tag 8 bis 10 */}
      <rect x={X0 + 7 * SCHRITT - 6} y={Y - 116} width={3 * SCHRITT + 8} height="186" rx="12" fill="none" stroke={F.leise} strokeWidth="2" strokeDasharray="8 7" />
      <Unterzeile x={mitte(9)} y={Y - 128} anker="middle">
        Tag 8, 9 oder 10
      </Unterzeile>

      {Array.from({ length: 17 }, (_, i) => {
        const tag = i + 1;
        const zelle = (
          <rect x={X0 + i * SCHRITT} y={Y} width={ZELLE} height="48" rx="6" fill={farbe(tag)} stroke={F.linie} strokeWidth="2" />
        );
        return ZEITPUNKT[tag] ? (
          <Folge key={tag} ab={ZEITPUNKT[tag]}>
            {zelle}
          </Folge>
        ) : (
          <g key={tag}>{zelle}</g>
        );
      })}

      {Object.keys(ZEITPUNKT).map((t) => {
        const tag = Number(t);
        return (
          <Folge key={tag} ab={ZEITPUNKT[tag]}>
            {MITTEL.includes(tag) && (
              <g transform={`translate(${mitte(tag)} ${Y - 50})`}>
                <Flasche />
              </g>
            )}
            {KAEMMEN.includes(tag) && (
              <g transform={`translate(${mitte(tag)} ${Y + 106}) scale(0.42)`}>
                <Kamm />
              </g>
            )}
            {tag === 17 && (
              <g transform={`translate(${mitte(tag)} ${Y + 104})`}>
                <Lupe />
              </g>
            )}
            <Unterzeile x={mitte(tag)} y={Y + 160} anker="middle" farbe={F.linie}>
              {tag === 1 ? 'Tag 1' : t}
            </Unterzeile>
          </Folge>
        );
      })}

      {/* Legende */}
      <g transform="translate(90 594)">
        <Flasche />
      </g>
      <Etikett x={130} y={604}>
        Läusemittel
      </Etikett>
      <g transform="translate(90 664) scale(0.42)">
        <Kamm />
      </g>
      <Etikett x={130} y={672}>
        nass auskämmen
      </Etikett>
      <g transform="translate(470 594)">
        <Lupe />
      </g>
      <Etikett x={502} y={604}>
        Kontrolle
      </Etikett>
    </Zeichnung>
  );
}
