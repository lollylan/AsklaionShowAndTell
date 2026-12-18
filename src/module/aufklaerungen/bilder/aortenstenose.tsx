import { Etikett, F, Fluss, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Linke Herzkammer mit Hauptschlagader im Längsschnitt, Nullpunkt in der Mitte der Klappe (y = 0).
// Die Schlagader reicht nach oben bis y = −222, die Kammer nach unten bis y = 256.
const KAMMER =
  'M-50 0 C-130 13 -150 108 -118 176 C-90 234 -30 256 0 256 C30 256 90 234 118 176 C150 108 130 13 50 0 Z';
const KAMMER_UMRISS = KAMMER.replace(' Z', '');
const INNEN_DUENN =
  'M-44 -2 L-42 8 C-108 23 -124 106 -98 162 C-74 212 -24 232 0 232 C24 232 74 212 98 162 C124 106 108 23 42 8 L44 -2 Z';
const INNEN_DICK =
  'M-40 -2 L-38 12 C-80 28 -94 98 -76 146 C-58 188 -20 204 0 204 C20 204 58 188 76 146 C94 98 80 28 38 12 L40 -2 Z';

/** Herzkammer und Hauptschlagader; die Klappe dazwischen gesund oder verkalkt. */
function Herzausgang({ x, eng }: { x: number; eng: boolean }) {
  const y = 372;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Hauptschlagader */}
      <rect x="-50" y="-222" width="100" height="222" fill={F.petrolDunkel} />
      <path d="M-50 -222 L-50 0 M50 -222 L50 0" {...KONTUR} />

      {/* Kammer: bei der Verengung ist der Muskel dick. In Bewegung zieht sie sich im Takt zusammen. */}
      <g className="aortenstenose-kammer-form">
        <path d={KAMMER} fill={eng ? F.kupfer : F.petrol} />
        <path d={KAMMER_UMRISS} {...KONTUR} />
        <path d={eng ? INNEN_DICK : INNEN_DUENN} fill={F.petrolDunkel} />
        <path d={(eng ? INNEN_DICK : INNEN_DUENN).replace(' Z', '')} fill="none" stroke={F.leise} strokeWidth="2" />
      </g>

      {eng ? (
        // Verkalkte Segel: dick und steif, nur ein schmaler Spalt bleibt.
        <g>
          <path d="M-50 -8 C-36 -20 -20 -32 -7 -40 L-5 -22 C-20 -12 -36 0 -50 10 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <path d="M50 -8 C36 -20 20 -32 7 -40 L5 -22 C20 -12 36 0 50 10 Z" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="-30" cy="-14" r="9" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
          <circle cx="30" cy="-14" r="9" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
          <circle cx="-16" cy="-26" r="6" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
          <circle cx="16" cy="-26" r="6" fill={F.kupfer} stroke={F.linie} strokeWidth="2" />
        </g>
      ) : (
        // Zarte Segel, weit geöffnet; in Bewegung schließen sie nach jedem Schlag.
        <g>
          <g className="aortenstenose-segel-links">
            <path d="M-50 0 L-40 -52" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
          </g>
          <g className="aortenstenose-segel-rechts">
            <path d="M50 0 L40 -52" stroke={F.creme} strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* Blutstrom: gesund breit, bei der Verengung ein dünner, schneller Strahl */}
      {eng ? (
        <>
          <Pfeil d="M0 -60 L0 -226" farbe={F.kupferHell} breite={4} />
          <Fluss d="M0 170 L0 -214" farbe={F.creme} breite={6} dauer={0.6} />
        </>
      ) : (
        <>
          <Pfeil d="M0 -60 L0 -226" breite={10} />
          <Fluss d="M-24 190 L-24 -214" farbe={F.creme} breite={7} dauer={1.1} />
          <Fluss d="M0 200 L0 -214" farbe={F.creme} breite={7} dauer={1.1} />
          <Fluss d="M24 190 L24 -214" farbe={F.creme} breite={7} dauer={1.1} />
        </>
      )}
    </g>
  );
}

/** Gesunde und verengte Aortenklappe im Vergleich. */
export default function Aortenstenose() {
  return (
    <Zeichnung titel="Zwei Herzkammern mit der Hauptschlagader darüber im Vergleich: links öffnet die gesunde Klappe weit und das Blut strömt breit hinaus; rechts ist die Klappe verkalkt und öffnet nur einen Spalt, nur ein dünner Strahl kommt durch, der Herzmuskel ist dick geworden">
      <Herzausgang x={185} eng={false} />
      <Herzausgang x={535} eng />

      <Etikett x={185} y={60} anker="middle">
        Gesunde Klappe
      </Etikett>
      <Unterzeile x={185} y={92} anker="middle">
        öffnet weit
      </Unterzeile>
      <Etikett x={535} y={60} anker="middle" farbe={F.kupferHell}>
        Verengte Klappe
      </Etikett>
      <Unterzeile x={535} y={92} anker="middle">
        verkalkt, öffnet wenig
      </Unterzeile>

      <Unterzeile x={360} y={258} anker="middle">
        Hauptschlagader
      </Unterzeile>
      <Zeiger von={[272, 250]} nach={[237, 250]} />
      <Zeiger von={[448, 250]} nach={[483, 250]} />

      <Unterzeile x={185} y={672} anker="middle">
        Herzkammer
      </Unterzeile>
      <Etikett x={535} y={668} anker="middle">
        Muskel wird dick
      </Etikett>
      <Unterzeile x={535} y={700} anker="middle">
        Herz muss stärker drücken
      </Unterzeile>
    </Zeichnung>
  );
}
