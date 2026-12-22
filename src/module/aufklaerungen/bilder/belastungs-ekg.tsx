import { Etikett, F, Unterzeile, Wachsen, Zeichnung, Zeiger } from './bausteine';

// Belastungs-EKG: Eine Person tritt auf dem Standfahrrad, Elektroden auf der Brust und eine
// Blutdruckmanschette am Arm, daneben der Bildschirm mit der EKG-Kurve. In Bewegung dreht sich
// das Schwungrad, und die Kurve auf dem Bildschirm zeichnet sich.

const KURVE =
  'M500 140 L522 140 L530 128 L538 140 L546 140 L552 152 L560 92 L568 164 L574 140 L590 140 L600 124 L612 140 L628 140 L634 152 L642 92 L650 164 L656 140 L670 140';

export default function BelastungsEkg() {
  return (
    <Zeichnung titel="Belastungs-EKG: Eine Person tritt auf einem Standfahrrad. Auf der Brust kleben Elektroden, am Oberarm sitzt eine Blutdruckmanschette, ein Bildschirm zeigt die EKG-Kurve.">
      {/* Boden und Standfahrrad */}
      <path d="M60 640 L660 640" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <path d="M170 636 L520 636" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      <path d="M250 630 L250 440 M210 420 L290 420" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      <path d="M250 560 L440 540 L470 345 M440 330 L500 345" fill="none" stroke={F.linie} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M440 540 L450 630" stroke={F.linie} strokeWidth="10" strokeLinecap="round" />
      <circle cx="440" cy="540" r="74" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
      <g className="belastungs-ekg-rad-form">
        <circle cx="440" cy="540" r="58" fill="none" stroke={F.leise} strokeWidth="3" />
        <path d="M382 540 L498 540 M440 482 L440 598 M399 499 L481 581 M399 581 L481 499" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx="440" cy="540" r="10" fill={F.linie} />

      {/* Kurbel und Pedale */}
      <circle cx="330" cy="552" r="14" fill={F.linie} />
      <path d="M312 508 L348 596" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
      <path d="M292 508 L332 508 M328 596 L368 596" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />

      {/* Person: hinteres Bein, Rumpf, vorderes Bein, Arm, Kopf */}
      <path d="M250 400 L330 420 L312 500" fill="none" stroke={F.petrol} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M250 395 L322 262" stroke={F.petrolHell} strokeWidth="64" strokeLinecap="round" />
      <path d="M252 400 L372 452 L348 588" fill="none" stroke={F.petrolHell} strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M326 262 L392 318 L462 334" fill="none" stroke={F.petrolHell} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="352" cy="186" r="40" fill={F.creme} stroke={F.linie} strokeWidth="4" />

      {/* Blutdruckmanschette am Oberarm */}
      <path d="M346 279 L374 303" stroke={F.kupfer} strokeWidth="34" strokeLinecap="butt" />

      {/* Elektroden mit Kabeln zum Bildschirm */}
      <path d="M306 318 C380 250 430 250 520 208 M292 348 C400 300 470 270 540 208" fill="none" stroke={F.leise} strokeWidth="2.5" />
      <circle cx="306" cy="318" r="9" fill={F.creme} stroke={F.kupfer} strokeWidth="4" />
      <circle cx="292" cy="348" r="9" fill={F.creme} stroke={F.kupfer} strokeWidth="4" />

      {/* Bildschirm */}
      <rect x="480" y="76" width="210" height="132" rx="14" fill={F.tief} stroke={F.linie} strokeWidth="4" />
      <Wachsen d={KURVE} farbe={F.kupferHell} breite={4} dauer={3} ab={0.4} />

      <Etikett x={585} y={56} anker="middle">
        EKG läuft mit
      </Etikett>

      <Etikett x={700} y={280} anker="end">
        Blutdruck
      </Etikett>
      <Unterzeile x={700} y={310} anker="end">
        wird mitgemessen
      </Unterzeile>
      <Zeiger von={[560, 272]} nach={[366, 290]} />

      <Etikett x={40} y={250}>
        Elektroden
      </Etikett>
      <Unterzeile x={40} y={280}>
        auf der Brust
      </Unterzeile>
      <Zeiger von={[190, 262]} nach={[296, 316]} />

      <Etikett x={360} y={692} anker="middle" farbe={F.kupferHell}>
        Der Widerstand steigt stufenweise
      </Etikett>
    </Zeichnung>
  );
}
