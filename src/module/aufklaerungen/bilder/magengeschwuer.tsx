import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

/** Magen mit Speiseröhre (von vorn). */
const MAGEN =
  'M236 60 L236 168 C150 172 116 262 128 362 C140 462 228 522 322 504 C372 494 404 472 424 450 L444 424 L414 396 C392 410 352 410 330 384 C300 350 300 250 290 168 L290 60 Z';

/** Zwölffingerdarm als C-Bogen hinter dem Magenausgang. */
const ZWOELFFINGERDARM = 'M432 426 C500 414 528 456 518 520 C508 584 448 596 404 574';

/** Magen und Zwölffingerdarm mit je einem Geschwür; rechts vergrößert: Das Geschwür reicht durch die Schleimhaut. */
export default function Magengeschwuer() {
  return (
    <Zeichnung titel="Der Magen von vorn mit dem Zwölffingerdarm dahinter. An der Innenseite des Magens und im Anfang des Zwölffingerdarms je ein Geschwür. Rechts oben vergrößert: Das Geschwür ist eine offene Stelle, die durch die Schleimhaut in die tiefere Wand reicht">
      <path d={ZWOELFFINGERDARM} {...KONTUR} strokeWidth="46" />
      <path d={ZWOELFFINGERDARM} {...KONTUR} stroke={F.petrolHell} strokeWidth="38" />
      <path d={MAGEN} {...KONTUR} fill={F.petrol} />

      <Folge ab={0.8}>
        <ellipse cx="300" cy="318" rx="12" ry="18" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <ellipse cx="486" cy="436" rx="14" ry="11" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
      </Folge>

      <Unterzeile x={200} y={590} anker="middle">
        Magen
      </Unterzeile>
      <Unterzeile x={560} y={650} anker="middle">
        Zwölffingerdarm
      </Unterzeile>

      {/* Verbindung zur Lupe */}
      <path d="M310 300 L452 196 M312 334 L460 300" fill="none" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />

      {/* Lupe */}
      <defs>
        <clipPath id="magengeschwuer-lupe">
          <circle cx="560" cy="230" r="120" />
        </clipPath>
      </defs>
      <circle cx="560" cy="230" r="120" fill={F.tief} />
      <g clipPath="url(#magengeschwuer-lupe)">
        <rect x="430" y="250" width="260" height="110" fill={F.petrolDunkel} />
        <path d="M430 196 L520 196 Q540 196 546 220 L556 262 Q560 274 568 262 L580 220 Q586 196 606 196 L690 196 L690 250 L430 250 Z" fill={F.petrolHell} />
        <path d="M430 250 L690 250 L690 300 L430 300 Z" fill={F.petrol} />
        <g className="magengeschwuer-krater">
          <path d="M520 196 Q540 196 546 220 L556 262 Q560 274 568 262 L580 220 Q586 196 606 196 Z" fill={F.kupfer} />
        </g>
        <path d="M430 196 L520 196 Q540 196 546 220 L556 262 Q560 274 568 262 L580 220 Q586 196 606 196 L690 196" {...KONTUR} strokeWidth="3" />
        <path d="M430 250 L536 250 M590 250 L690 250 M430 300 L690 300" stroke={F.linie} strokeWidth="2" opacity="0.6" />
        {/* Säuretropfen */}
        <g fill={F.kupferHell} className="magengeschwuer-saeure">
          <circle cx="520" cy="150" r="6" />
          <circle cx="562" cy="128" r="5" />
          <circle cx="604" cy="156" r="6" />
        </g>
      </g>
      <circle cx="560" cy="230" r="120" {...KONTUR} />
      <Unterzeile x={560} y={92} anker="middle">
        Schleimhaut
      </Unterzeile>
      <Folge ab={1.6}>
        <Etikett x={560} y={392} anker="middle" farbe={F.kupferHell}>
          Geschwür
        </Etikett>
      </Folge>
    </Zeichnung>
  );
}
