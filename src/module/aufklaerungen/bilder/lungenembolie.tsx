import { Etikett, F, KONTUR, Pfeil, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Herzform um den Nullpunkt, etwa 68 breit und 70 hoch.
const HERZ =
  'M0 -14 C-6 -30 -34 -30 -34 -6 C-34 14 -12 26 0 40 C12 26 34 14 34 -6 C34 -30 6 -30 0 -14 Z';

const KOERPER =
  'M110 160 Q210 140 310 160 C320 250 322 350 316 430 L300 700 L226 700 L212 450 L208 450 L194 700 L120 700 L104 430 C98 350 100 250 110 160 Z';

/** Weg des Gerinnsels: aus der Beinvene hinauf, durch das Herz in die Lunge. */
const WEG =
  'M258 566 C254 500 244 452 234 412 C226 380 222 346 224 316 C228 292 240 272 254 254';

/** Ein Gerinnsel aus der Beinvene wandert durch das Herz und verstopft ein Gefäß in der Lunge. */
export default function Lungenembolie() {
  return (
    <Zeichnung titel="Ein Mensch von vorn mit Lunge, Herz und einer Beinvene: In der Beinvene sitzt ein Blutgerinnsel, eine Thrombose. Ein Stück löst sich, wandert mit dem Blut durch das Herz und bleibt in einem Gefäß der Lunge stecken; der Bereich dahinter bekommt kein Blut mehr">
      <circle cx="210" cy="86" r="50" {...KONTUR} fill={F.petrol} />
      <path d={KOERPER} {...KONTUR} fill={F.petrol} />

      {/* Lungen */}
      <path d="M196 190 C160 180 126 220 124 290 C122 340 150 356 194 344 C202 300 204 240 196 190 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      <path d="M224 190 C260 180 294 220 296 290 C298 340 270 356 226 344 C218 300 216 240 224 190 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
      {/* In Bewegung färbt sich der Bereich hinter dem Gerinnsel erst, wenn es ankommt. */}
      <g className="lungenembolie-bereich">
        <path d="M262 236 C272 206 286 198 292 212 C298 240 298 264 292 284 Z" fill={F.kupfer} fillOpacity="0.8" />
      </g>

      {/* Lungenschlagadern */}
      <g fill="none" stroke={F.creme} strokeWidth="5" strokeLinecap="round">
        <path d="M212 304 L212 282 M212 284 C196 272 180 262 158 254 M212 284 C228 272 240 266 256 254" />
        <path d="M176 262 C170 244 166 230 160 214 M176 262 C166 278 156 290 146 304 M248 258 C256 244 262 232 270 222 M248 258 C258 274 266 288 274 304" />
      </g>

      {/* Herz */}
      <path d={HERZ} transform="translate(212 334) scale(1.1)" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />

      {/* Beinvene mit Thrombose */}
      <path d="M262 690 C258 580 250 480 238 432 C232 404 228 384 226 372" fill="none" stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="261" cy="604" rx="9" ry="24" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
      <Pfeil d={WEG} farbe={F.kupferHell} breite={3} />

      {/* Das Gerinnsel in der Lunge; in Bewegung wandert es vom Bein hierher. */}
      <g className="lungenembolie-gerinnsel-form">
        <ellipse cx="266" cy="230" rx="8" ry="12" transform="rotate(35 266 230)" fill={F.kupfer} stroke={F.kupferHell} strokeWidth="3" />
      </g>

      <Zeiger von={[352, 214]} nach={[294, 226]} />
      <Etikett x={362} y={212} farbe={F.kupferHell}>
        Lungenembolie
      </Etikett>
      <Unterzeile x={362} y={244}>
        Gerinnsel verstopft
      </Unterzeile>
      <Unterzeile x={362} y={272}>
        ein Gefäß der Lunge
      </Unterzeile>

      <Zeiger von={[352, 420]} nach={[240, 440]} />
      <Etikett x={362} y={418}>
        Wandert mit dem Blut
      </Etikett>
      <Unterzeile x={362} y={450}>
        durch das Herz in die Lunge
      </Unterzeile>

      <Zeiger von={[352, 600]} nach={[274, 604]} />
      <Etikett x={362} y={598}>
        Thrombose im Bein
      </Etikett>
      <Unterzeile x={362} y={630}>
        hier beginnt es meist
      </Unterzeile>
    </Zeichnung>
  );
}
