import { Etikett, F, Fluss, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Herz mit Herzkranzgefäßen: Ein Gefäß ist durch ein Gerinnsel verschlossen, der Muskel dahinter bekommt kein Blut. */
export default function Herzinfarkt() {
  return (
    <Zeichnung titel="Herz mit Herzkranzgefäßen: Ein Gefäß ist durch ein Blutgerinnsel verschlossen, vergrößert als Querschnitt gezeigt. Der Herzmuskel hinter dem Verschluss bekommt keinen Sauerstoff mehr. Jede Minute zählt">
      {/* Hauptschlagader, liegt hinter dem Herzen */}
      <path d="M255 240 C255 160 265 125 330 120" fill="none" stroke={F.linie} strokeWidth="44" />
      <path d="M255 240 C255 160 265 125 332 120" fill="none" stroke={F.petrolDunkel} strokeWidth="36" />

      {/* Herz */}
      <path
        d="M250 235 C225 175 150 165 105 205 C55 250 60 340 105 405 C150 470 230 510 290 550 C340 500 420 440 445 350 C465 275 430 195 365 185 C310 178 265 200 250 235 Z"
        {...KONTUR}
        fill={F.petrol}
      />

      {/* Gebiet hinter dem Verschluss: wird nicht mehr versorgt */}
      <defs>
        <clipPath id="herzinfarkt-herz">
          <path d="M250 235 C225 175 150 165 105 205 C55 250 60 340 105 405 C150 470 230 510 290 550 C340 500 420 440 445 350 C465 275 430 195 365 185 C310 178 265 200 250 235 Z" />
        </clipPath>
      </defs>
      <Folge ab={1.6} von={0} dauer={2.4}>
        <path
          d="M286 328 C330 340 384 386 410 440 L330 580 L250 580 C236 540 214 500 206 470 C214 420 250 360 286 328 Z"
          fill={F.kupfer}
          fillOpacity="0.78"
          clipPath="url(#herzinfarkt-herz)"
        />
      </Folge>
      <path
        d="M250 235 C225 175 150 165 105 205 C55 250 60 340 105 405 C150 470 230 510 290 550 C340 500 420 440 445 350 C465 275 430 195 365 185 C310 178 265 200 250 235 Z"
        {...KONTUR}
      />

      {/* Herzkranzgefäße; hinter dem Verschluss leer */}
      <g fill="none" stroke={F.creme} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M245 240 C200 250 150 280 130 340 C120 380 140 420 170 445" />
        <path d="M262 240 C272 258 280 278 285 302" />
        <path d="M275 240 C320 232 375 245 400 282" />
      </g>
      <g fill="none" stroke={F.tief} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M289 334 C296 380 293 430 285 480" />
        <path d="M291 367 C320 375 345 398 355 430" />
      </g>

      {/* Blut fließt nur noch bis zum Verschluss */}
      <Fluss d="M245 240 C200 250 150 280 130 340 C120 380 140 420 170 445" farbe={F.kupfer} breite={7} dauer={1.2} />
      <Fluss d="M275 240 C320 232 375 245 400 282" farbe={F.kupfer} breite={7} dauer={1.2} />
      <Fluss d="M262 240 C272 258 278 272 282 290" farbe={F.kupfer} breite={7} dauer={2.4} />

      {/* Verschluss */}
      <line x1="284" y1="304" x2="289" y2="332" stroke={F.kupferHell} strokeWidth="14" strokeLinecap="round" />
      <circle cx="287" cy="318" r="30" fill="none" stroke={F.kupferHell} strokeWidth="4" />
      <line x1="317" y1="320" x2="470" y2="330" stroke={F.kupferHell} strokeWidth="2" strokeLinecap="round" />

      {/* Vergrößerter Querschnitt: Ablagerung, die Lichtung ist vom Gerinnsel verstopft */}
      <circle cx="570" cy="330" r="100" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <circle cx="570" cy="330" r="82" fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
      <circle cx="592" cy="350" r="40" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      <Folge ab={0.8} von={0} dauer={1.4}>
        <path
          d="M566 338 Q570 318 590 322 Q606 310 616 330 Q630 346 614 362 Q608 382 588 374 Q566 380 566 358 Q556 348 566 338 Z"
          fill={F.kupferHell}
          stroke={F.linie}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </Folge>

      <Etikett x={570} y={178} anker="middle" farbe={F.kupferHell}>
        Verschluss
      </Etikett>
      <Unterzeile x={570} y={208} anker="middle">
        unter der Lupe
      </Unterzeile>

      <Zeiger von={[628, 462]} nach={[600, 356]} />
      <Etikett x={690} y={492} anker="end">
        Blutgerinnsel
      </Etikett>
      <Unterzeile x={690} y={522} anker="end">
        verstopft das Gefäß
      </Unterzeile>

      <Zeiger von={[120, 574]} nach={[262, 470]} />
      <Etikett x={40} y={602}>
        Herzmuskel
      </Etikett>
      <Unterzeile x={40} y={632}>
        ohne Sauerstoff
      </Unterzeile>

      <Etikett x={360} y={690} anker="middle" farbe={F.kupferHell}>
        Jede Minute zählt
      </Etikett>
    </Zeichnung>
  );
}
