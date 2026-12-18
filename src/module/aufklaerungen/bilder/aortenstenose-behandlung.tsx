import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

// Herzform um den Nullpunkt, etwa 68 breit und 70 hoch.
const HERZ =
  'M0 -14 C-6 -30 -34 -30 -34 -6 C-34 14 -12 26 0 40 C12 26 34 14 34 -6 C34 -30 6 -30 0 -14 Z';

const KOERPER =
  'M105 170 Q175 150 245 170 C258 240 260 330 256 410 L250 560 L192 560 L180 430 L170 430 L158 560 L100 560 L94 410 C90 330 92 240 105 170 Z';

/** Hauptschlagader vom Herzen über den Bogen hinab und die Beckenschlagadern in die Beine. */
const AORTA = 'M200 232 C200 196 168 192 164 222 L164 400';
const BECKEN_LINKS = 'M164 400 C152 430 132 470 128 545';
const BECKEN_RECHTS = 'M164 400 C182 430 214 470 218 545';
/** Weg des Katheters: von der Leiste hinauf, über den Bogen bis an die Klappe. */
const KATHETER = 'M218 545 C214 470 182 430 164 400 L164 222 C168 192 200 196 200 236';

/** Vergrößerter Herzausgang, Nullpunkt in der Mitte der Klappe. */
const KAMMER =
  'M-48 0 C-100 12 -114 84 -92 134 C-74 172 -28 188 0 188 C28 188 74 172 92 134 C114 84 100 12 48 0';
const KAMMER_INNEN =
  'M-42 -2 L-40 8 C-86 20 -96 82 -78 124 C-62 156 -22 168 0 168 C22 168 62 156 78 124 C96 82 86 20 40 8 L42 -2 Z';

/** Neue Klappe per Katheter (TAVI): Weg über die Leiste und die entfaltete Klappe im Drahtgerüst. */
export default function AortenstenoseBehandlung() {
  return (
    <Zeichnung titel="Links ein Mensch von vorn: Ein dünner Katheter wird über die Leistenschlagader und die Hauptschlagader bis ans Herz geschoben. Rechts vergrößert: Die neue Klappe in einem Drahtgerüst hat sich in der alten, verkalkten Klappe entfaltet und drückt sie zur Seite, das Blut strömt wieder breit hinaus. Alternativ wird die Klappe in einer Operation ersetzt">
      {/* Mensch von vorn */}
      <circle cx="175" cy="100" r="44" {...KONTUR} fill={F.petrol} />
      <path d={KOERPER} {...KONTUR} fill={F.petrol} />
      <path d={HERZ} transform="translate(196 252) scale(1.2)" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" />
      <g fill="none" stroke={F.creme} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <path d={AORTA} />
        <path d={BECKEN_LINKS} />
        <path d={BECKEN_RECHTS} />
      </g>
      {/* Der Katheter schiebt sich von der Leiste bis ans Herz. */}
      <Wachsen d={KATHETER} farbe={F.kupfer} breite={4} dauer={2.2} ab={0.4} />
      <circle cx="218" cy="545" r="6" fill={F.kupfer} />

      {/* Lupe auf die Klappe */}
      <circle cx="200" cy="232" r="22" fill="none" stroke={F.kupferHell} strokeWidth="3" />
      <line x1="222" y1="230" x2="500" y2="290" stroke={F.kupferHell} strokeWidth="2" strokeLinecap="round" />

      {/* Herzausgang vergrößert */}
      <g transform="translate(560 340)">
        <rect x="-48" y="-210" width="96" height="210" fill={F.petrolDunkel} />
        <path d="M-48 -210 L-48 0 M48 -210 L48 0" {...KONTUR} />
        <path d={`${KAMMER} Z`} fill={F.petrol} />
        <path d={KAMMER} {...KONTUR} />
        <path d={KAMMER_INNEN} fill={F.petrolDunkel} />

        {/* alte, verkalkte Segel: werden an die Wand gedrückt */}
        <g className="aortenstenose-behandlung-alt-links">
          <path d="M-46 6 L-40 -54 L-30 -52 L-34 6 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="2" strokeLinejoin="round" />
        </g>
        <g className="aortenstenose-behandlung-alt-rechts">
          <path d="M46 6 L40 -54 L30 -52 L34 6 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="2" strokeLinejoin="round" />
        </g>

        {/* neue Klappe im Drahtgerüst; in Bewegung entfaltet sie sich */}
        <g className="aortenstenose-behandlung-stent-form">
          <rect x="-30" y="-78" width="60" height="88" fill="none" stroke={F.leise} strokeWidth="3" />
          <path
            d="M-30 -56 L-15 -78 L0 -56 L15 -78 L30 -56 M-30 -34 L-15 -56 L0 -34 L15 -56 L30 -34 M-30 -12 L-15 -34 L0 -12 L15 -34 L30 -12 M-30 10 L-15 -12 L0 10 L15 -12 L30 10"
            fill="none"
            stroke={F.linie}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M-28 8 L-18 -40" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
          <path d="M28 8 L18 -40" stroke={F.petrolHell} strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* danach strömt das Blut wieder breit */}
        <Pfeil d="M0 -96 L0 -206" breite={8} />
        <Fluss d="M-12 150 L-12 -200" farbe={F.creme} breite={7} dauer={1.1} ab={3} />
        <Fluss d="M12 150 L12 -200" farbe={F.creme} breite={7} dauer={1.1} ab={3} />
      </g>

      <Etikett x={560} y={70} anker="middle">
        Neue Klappe
      </Etikett>
      <Unterzeile x={560} y={100} anker="middle">
        im Drahtgerüst
      </Unterzeile>

      <Folge ab={0.4}>
        <Etikett x={40} y={624}>
          Katheter (TAVI)
        </Etikett>
        <Unterzeile x={40} y={656}>
          meist über die Leiste
        </Unterzeile>
      </Folge>
      <Folge ab={3.6}>
        <Etikett x={680} y={624} anker="end">
          Oder Operation
        </Etikett>
        <Unterzeile x={680} y={656} anker="end">
          am offenen Herzen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
