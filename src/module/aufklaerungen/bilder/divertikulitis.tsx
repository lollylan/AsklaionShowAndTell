import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Kleiner Dickdarm im Bauch (Blick von vorn): Die linke Körperseite liegt im Bild rechts. */
const DARM = 'M110 470 L110 330 C110 300 125 292 150 292 L290 292 C315 292 330 300 330 330 L330 430 C330 470 290 470 260 500 L250 520';

/** Darmwand im Ausschnitt mit drei Säckchen, das rechte entzündet. */
export default function Divertikulitis() {
  return (
    <Zeichnung titel="Links der Bauch von vorn mit dem Dickdarm; der Abschnitt links unten im Bauch ist hervorgehoben. Rechts vergrößert die Darmwand mit kleinen Ausstülpungen nach außen, den Divertikeln. Eine davon ist entzündet: die Divertikulitis">
      {/* Bauch */}
      <path d="M70 230 Q60 400 90 560 Q220 610 350 560 Q380 400 370 230 Z" {...KONTUR} fill={F.petrolDunkel} />
      <path d={DARM} {...KONTUR} strokeWidth="38" />
      <path d={DARM} {...KONTUR} stroke={F.petrol} strokeWidth="30" />
      <Folge ab={1.6}>
        <circle cx="318" cy="452" r="34" fill="none" stroke={F.kupfer} strokeWidth="5" />
      </Folge>
      <Etikett x={220} y={620} anker="middle" farbe={F.kupferHell}>
        Schmerz links unten
      </Etikett>
      <Unterzeile x={220} y={190} anker="middle">
        Bauch von vorn
      </Unterzeile>

      {/* Verbindung zur Lupe */}
      <path d="M346 430 L430 330 M346 476 L430 520" fill="none" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />

      {/* Ausschnitt */}
      <defs>
        <clipPath id="divertikulitis-lupe">
          <circle cx="530" cy="420" r="160" />
        </clipPath>
      </defs>
      <circle cx="530" cy="420" r="160" fill={F.tief} />
      <g clipPath="url(#divertikulitis-lupe)">
        {/* Darmwand oben und unten, dazwischen das Innere */}
        <rect x="360" y="340" width="340" height="26" fill={F.petrol} />
        <rect x="360" y="444" width="340" height="26" fill={F.petrol} />
        {/* Säckchen nach außen */}
        <path d="M428 342 C424 286 478 286 474 342 Z" fill={F.petrol} />
        <path d="M560 342 C556 290 606 290 602 342 Z" fill={F.petrol} />
        <path d="M462 468 C458 522 510 522 506 468 Z" fill={F.petrol} />
        <path
          d="M360 340 L428 340 C424 286 478 286 474 340 L560 340 C556 290 606 290 602 340 L700 340 M360 366 L700 366 M360 444 L700 444 M360 470 L462 470 C458 522 510 522 506 470 L700 470"
          {...KONTUR}
          strokeWidth="3"
        />
        <Folge ab={1.0}>
          <path d="M562 470 C556 530 616 530 610 470 Z" fill={F.kupfer} />
          <path d="M562 470 C556 530 616 530 610 470" {...KONTUR} strokeWidth="3" />
          <path d="M556 522 L544 536 M616 522 L628 536" {...KONTUR} stroke={F.kupferHell} strokeWidth="4" />
        </Folge>
      </g>
      <circle cx="530" cy="420" r="160" {...KONTUR} />

      <Unterzeile x={530} y={230} anker="middle">
        Divertikel
      </Unterzeile>
      <Zeiger von={[500, 240]} nach={[451, 310]} />
      <Folge ab={2.0}>
        <Etikett x={586} y={636} anker="middle" farbe={F.kupferHell}>
          entzündet
        </Etikett>
        <Zeiger von={[586, 606]} nach={[586, 500]} />
      </Folge>
    </Zeichnung>
  );
}
