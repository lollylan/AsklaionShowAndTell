import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

const HAUT = 560;
const SENSOR_ZUM_HANDY = 'M172 516 C196 380 236 250 292 180';
const HANDY_ZUR_PUMPE = 'M360 272 L360 396';

/** Sensor, Handy und Pumpe arbeiten zusammen; der Pen liegt als Ersatz bereit. */
export default function DiabetesTyp1Technik() {
  return (
    <Zeichnung titel="Ein Sensor auf der Haut misst den Zucker und funkt den Wert ans Handy; das Handy zeigt den Verlauf und passt das Insulin der Pumpe an, die es über einen dünnen Schlauch unter die Haut gibt. Daneben ein Pen als Ersatz">
      {/* Haut */}
      <rect x="40" y={HAUT} width="640" height="40" fill={F.kupferHell} fillOpacity="0.25" />
      <path d={`M40 ${HAUT} L680 ${HAUT}`} {...KONTUR} />

      {/* Handy mit Zuckerverlauf */}
      <rect x="300" y="60" width="120" height="210" rx="18" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <rect x="314" y="84" width="92" height="150" rx="6" fill={F.tief} />
      <rect x="314" y="130" width="92" height="50" fill={F.petrol} />
      <path d="M318 196 C334 196 340 150 356 150 C372 150 376 170 390 160 L402 150" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      <circle cx="360" cy="252" r="7" fill={F.leise} />
      <Etikett x={444} y={150}>
        Handy
      </Etikett>
      <Unterzeile x={444} y={184}>
        zeigt den Verlauf
      </Unterzeile>

      {/* Sensor auf der Haut */}
      <ellipse cx="150" cy={HAUT - 14} rx="52" ry="16" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <circle cx="150" cy={HAUT - 18} r="10" fill={F.petrol} />
      <path d={`M150 ${HAUT} L150 ${HAUT + 28}`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
      <Pfeil d={SENSOR_ZUM_HANDY} farbe={F.leise} breite={4} />
      <Fluss d={SENSOR_ZUM_HANDY} farbe={F.kupferHell} breite={8} dauer={1.2} ab={0.6} />

      {/* Pumpe mit Schlauch */}
      <Folge ab={1.4}>
        <Pfeil d={HANDY_ZUR_PUMPE} farbe={F.leise} breite={4} />
        <Fluss d={HANDY_ZUR_PUMPE} farbe={F.kupferHell} breite={8} dauer={1.2} ab={1.8} />
        <Unterzeile x={378} y={340}>
          passt Insulin an
        </Unterzeile>
      </Folge>
      <rect x="300" y="404" width="120" height="84" rx="16" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <rect x="316" y="420" width="56" height="30" rx="5" fill={F.tief} />
      <circle cx="396" cy="436" r="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="2.5" />
      <path d={`M360 488 C360 520 400 520 410 ${HAUT - 6}`} fill="none" stroke={F.linie} strokeWidth="3" />
      <rect x="400" y={HAUT - 10} width="22" height="10" rx="3" fill={F.creme} stroke={F.linie} strokeWidth="2.5" />
      <path d={`M411 ${HAUT} L411 ${HAUT + 24}`} stroke={F.linie} strokeWidth="3" strokeLinecap="round" />

      {/* Pen als Ersatz */}
      <Folge ab={2.6}>
        <g transform="translate(600 470) rotate(-60)">
          <rect x="-70" y="-15" width="120" height="30" rx="10" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
          <rect x="-90" y="-10" width="20" height="20" rx="4" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
          <path d="M50 -8 L62 -8 L62 8 L50 8" {...KONTUR} />
          <path d="M62 0 L80 0" stroke={F.linie} strokeWidth="3" strokeLinecap="round" />
          <rect x="-40" y="-8" width="40" height="16" rx="3" fill={F.tief} />
        </g>
      </Folge>

      <Etikett x={150} y={644} anker="middle">
        Sensor
      </Etikett>
      <Unterzeile x={150} y={676} anker="middle">
        misst den Zucker
      </Unterzeile>
      <Etikett x={380} y={644} anker="middle">
        Pumpe
      </Etikett>
      <Unterzeile x={380} y={676} anker="middle">
        gibt Insulin
      </Unterzeile>
      <Etikett x={600} y={644} anker="middle">
        Pen
      </Etikett>
      <Unterzeile x={600} y={676} anker="middle">
        als Ersatz
      </Unterzeile>
    </Zeichnung>
  );
}
