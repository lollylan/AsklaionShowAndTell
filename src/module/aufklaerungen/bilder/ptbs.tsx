import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const ACHSE_Y = 520;
const MONAT_X = 380;

/**
 * Belastung nach einem extrem belastenden Erlebnis: Bei den meisten klingt sie in den ersten
 * Wochen ab (Petrol); bleibt sie über einen Monat hoch, spricht man von PTBS (Kupfer).
 */
export default function Ptbs() {
  return (
    <Zeichnung titel="Verlauf der Belastung nach einem schlimmen Erlebnis: Bei einer normalen Reaktion ist sie anfangs hoch und klingt in den ersten Wochen ab. Bei einer PTBS bleibt sie auch nach einem Monat hoch">
      {/* Blitz: das Erlebnis */}
      <path d="M128 40 L100 98 L122 98 L104 150 L150 82 L128 82 L146 40 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <Etikett x={170} y={104}>
        Erlebnis
      </Etikett>

      {/* Achsen */}
      <path d={`M80 200 L80 ${ACHSE_Y}`} {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Pfeil d={`M80 ${ACHSE_Y} L670 ${ACHSE_Y}`} farbe={F.leise} breite={3} />
      <Unterzeile x={92} y={196}>
        Belastung
      </Unterzeile>
      <line x1={MONAT_X} y1="210" x2={MONAT_X} y2={ACHSE_Y} stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" />
      <Unterzeile x={MONAT_X} y={ACHSE_Y + 40} anker="middle">
        ein Monat
      </Unterzeile>

      {/* normale Reaktion: klingt ab */}
      <Wachsen d="M124 240 Q200 240 260 360 Q320 470 420 480 L650 488" farbe={F.petrolHell} breite={6} ab={0.6} dauer={2.4} />
      {/* PTBS: bleibt hoch */}
      <Wachsen
        d="M124 240 Q190 236 240 270 Q290 300 340 262 Q390 226 440 258 Q490 290 540 252 Q590 222 650 250"
        farbe={F.kupfer}
        breite={6}
        ab={2.4}
        dauer={2.6}
      />

      <Folge ab={1.6}>
        <line x1="80" y1="620" x2="130" y2="620" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
        <Unterzeile x={146} y={628}>
          normale Reaktion: klingt ab
        </Unterzeile>
      </Folge>
      <Folge ab={4.4}>
        <line x1="80" y1="668" x2="130" y2="668" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <Etikett x={146} y={677} farbe={F.kupferHell}>
          PTBS: bleibt
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
