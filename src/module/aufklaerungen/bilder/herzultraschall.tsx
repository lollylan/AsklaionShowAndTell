import { Etikett, F, Fluss, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Herzultraschall: Der Schallkopf sitzt zwischen den Rippen, sein Schallfächer erfasst das Herz
// mit Vorhöfen, Kammern, Scheidewand und Klappen. In Bewegung schlägt das Herz ruhig, und Blut
// strömt durch die Klappen aus den Vorhöfen in die Kammern.

const HERZ =
  'M360 620 C200 530 150 410 170 310 C185 225 285 200 360 262 C435 200 535 225 550 310 C570 410 520 530 360 620 Z';

export default function Herzultraschall() {
  return (
    <Zeichnung titel="Herzultraschall: Der Schallkopf liegt auf der Brust, sein Schallfächer erfasst das Herz. Zu sehen sind die beiden Vorhöfe oben, die beiden Kammern unten und dazwischen die Herzklappen.">
      <defs>
        <clipPath id="herzultraschall-herz">
          <path d={HERZ} />
        </clipPath>
      </defs>

      {/* Schallfächer und Schallkopf */}
      <path d="M592 150 L120 330 L400 700 Z" fill={F.petrolHell} fillOpacity="0.22" />
      <g transform="rotate(42 610 120)">
        <rect x="578" y="20" width="64" height="120" rx="16" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <path d="M610 20 Q610 -6 630 -20" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Herz */}
      <g className="herzultraschall-schlag-form">
        <path d={HERZ} fill={F.petrol} />
        <g clipPath="url(#herzultraschall-herz)">
          <rect x="140" y="180" width="440" height="200" fill={F.petrolHell} />
          <path d="M360 240 L360 620" stroke={F.linie} strokeWidth="10" />
          {/* Klappen: je zwei Segel mit Öffnung */}
          <path d="M172 378 L236 392 M348 378 L296 392" stroke={F.kupferHell} strokeWidth="9" strokeLinecap="round" />
          <path d="M372 378 L424 392 M548 378 L484 392" stroke={F.kupferHell} strokeWidth="9" strokeLinecap="round" />
        </g>
        <path d={HERZ} fill="none" stroke={F.linie} strokeWidth="6" strokeLinejoin="round" />
        <Fluss d="M266 300 L266 480" farbe={F.creme} dauer={1.6} />
        <Fluss d="M454 300 L454 480" farbe={F.creme} dauer={1.6} />
      </g>

      <Etikett x={500} y={62} anker="end">
        Schallkopf
      </Etikett>
      <Unterzeile x={500} y={92} anker="end">
        zwischen den Rippen
      </Unterzeile>

      <Etikett x={30} y={170}>
        Vorhöfe
      </Etikett>
      <Unterzeile x={30} y={200}>
        sammeln das Blut
      </Unterzeile>
      <Zeiger von={[130, 212]} nach={[250, 320]} />

      <Etikett x={30} y={560}>
        Kammern
      </Etikett>
      <Unterzeile x={30} y={590}>
        pumpen es weiter
      </Unterzeile>
      <Zeiger von={[150, 540]} nach={[270, 480]} />

      <Etikett x={700} y={500} anker="end">
        Herzklappen
      </Etikett>
      <Unterzeile x={700} y={530} anker="end">
        Ventile
      </Unterzeile>
      <Zeiger von={[612, 476]} nach={[490, 394]} />

      <Etikett x={360} y={690} anker="middle" farbe={F.kupferHell}>
        Das Herz ist in Bewegung zu sehen
      </Etikett>
    </Zeichnung>
  );
}
