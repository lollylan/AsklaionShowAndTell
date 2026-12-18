import { Etikett, F, Folge, KONTUR, Pfeil, Zeichnung } from './bausteine';

const MX = 360;
const MY = 320;

/** Bus, Einkaufswagen und Auto am Rand des Alltags; durch Vermeiden zieht sich der Kreis um das Zuhause eng zusammen – Schritt für Schritt geht es zurück. */
export default function PanikattackenVermeiden() {
  return (
    <Zeichnung titel="Ein Haus in der Mitte, außen herum ein großer gestrichelter Kreis mit Bus, Einkaufswagen und Auto: der frühere Alltag. Durch Vermeiden zieht sich ein kupferner Kreis eng um das Haus zusammen. Eine Treppe führt Schritt für Schritt wieder hinaus zum Bus">
      {/* früherer Alltag */}
      <circle cx={MX} cy={MY} r="250" fill="none" stroke={F.leise} strokeWidth="3" strokeDasharray="12 12" />

      {/* Bus oben links */}
      <g transform="translate(183 143)">
        <rect x="-44" y="-30" width="88" height="56" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <rect x="-34" y="-20" width="20" height="18" rx="3" fill={F.creme} />
        <rect x="-8" y="-20" width="20" height="18" rx="3" fill={F.creme} />
        <rect x="18" y="-20" width="18" height="18" rx="3" fill={F.creme} />
        <circle cx="-24" cy="28" r="9" fill={F.tief} stroke={F.linie} strokeWidth="3" />
        <circle cx="24" cy="28" r="9" fill={F.tief} stroke={F.linie} strokeWidth="3" />
      </g>
      {/* Einkaufswagen oben rechts */}
      <g transform="translate(537 143)">
        <path d="M-40 -26 L-28 -26 L-18 14 L30 14 L38 -14 L-24 -14" {...KONTUR} strokeWidth="5" />
        <circle cx="-12" cy="28" r="7" fill={F.linie} />
        <circle cx="24" cy="28" r="7" fill={F.linie} />
      </g>
      {/* Auto unten */}
      <g transform="translate(360 570)">
        <path d="M-48 10 L-48 -6 L-30 -8 L-16 -28 L20 -28 L34 -8 L48 -4 L48 10 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="-26" cy="12" r="10" fill={F.tief} stroke={F.linie} strokeWidth="3" />
        <circle cx="26" cy="12" r="10" fill={F.tief} stroke={F.linie} strokeWidth="3" />
      </g>

      {/* Zuhause */}
      <path d={`M${MX - 40} ${MY + 36} L${MX - 40} ${MY - 4} L${MX} ${MY - 40} L${MX + 40} ${MY - 4} L${MX + 40} ${MY + 36} Z`} {...KONTUR} fill={F.petrol} />
      <rect x={MX - 10} y={MY + 10} width="20" height="26" fill={F.creme} />

      {/* Der Alltag wird enger */}
      <g className="panikattacken-vermeiden-enger-form">
        <circle cx={MX} cy={MY} r="100" fill="none" stroke={F.kupfer} strokeWidth="7" />
      </g>
      <Etikett x={MX} y={MY + 150} anker="middle" farbe={F.kupferHell}>
        Alltag wird enger
      </Etikett>

      {/* Schritt für Schritt zurück */}
      <Folge ab={4}>
        <Pfeil d="M392 268 L420 268 L420 244 L446 244 L446 220 L472 220 L472 196 L500 196" farbe={F.linie} breite={6} />
        <Etikett x={MX} y={680} anker="middle">
          Schritt für Schritt zurück
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
