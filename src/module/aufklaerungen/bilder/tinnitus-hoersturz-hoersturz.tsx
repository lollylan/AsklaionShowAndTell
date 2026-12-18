import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

/** Watte aus Kreisen, um (0, 0). */
function Watte() {
  return (
    <g fill={F.kupferHell} stroke={F.linie} strokeWidth="3">
      <circle cx="-14" cy="6" r="18" />
      <circle cx="12" cy="-10" r="20" />
      <circle cx="18" cy="14" r="16" />
      <circle cx="-4" cy="-18" r="14" />
    </g>
  );
}

/**
 * Oben ein Kopf von vorn, im rechten Ohr Watte; unten das Hören über die Tage: plötzlicher
 * Abfall, danach erholt es sich oft.
 */
export default function TinnitusHoersturzHoersturz() {
  return (
    <Zeichnung titel="Oben ein Kopf von vorn, in einem Ohr Watte: So fühlt sich ein Hörsturz an. Unten eine Kurve des Hörens über die Tage: erst gleichmäßig, dann plötzlich schlechter, danach erholt es sich oft wieder">
      {/* Kopf von vorn */}
      <ellipse cx="262" cy="190" rx="14" ry="30" {...KONTUR} fill={F.creme} />
      <ellipse cx="458" cy="190" rx="14" ry="30" {...KONTUR} fill={F.creme} />
      <ellipse cx="360" cy="180" rx="92" ry="106" {...KONTUR} fill={F.creme} />
      <circle cx="326" cy="166" r="8" fill={F.tief} />
      <circle cx="394" cy="166" r="8" fill={F.tief} />
      <path d="M360 182 L352 214 L366 214" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M334 240 Q360 252 386 240" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />

      <Folge ab={1.4}>
        <g transform="translate(488 188)">
          <Watte />
        </g>
        <Unterzeile x={560} y={286} anker="middle" farbe={F.kupferHell}>
          wie Watte im Ohr
        </Unterzeile>
      </Folge>

      {/* Hören über die Tage */}
      <path d="M120 380 L120 610 L640 610" {...KONTUR} stroke={F.leise} strokeWidth="3" />
      <Unterzeile x={120} y={364}>
        Hören
      </Unterzeile>
      <Unterzeile x={640} y={648} anker="end">
        Tage
      </Unterzeile>

      <Wachsen d="M132 420 L320 420" farbe={F.petrolHell} breite={7} ab={0.3} dauer={1} />
      <Wachsen d="M320 420 L340 548 L372 548" farbe={F.kupfer} breite={7} ab={1.3} dauer={0.5} />
      <Wachsen d="M372 548 C440 548 480 460 630 448" farbe={F.leise} breite={6} ab={2.4} dauer={1.8} />

      <Folge ab={1.8}>
        <Etikett x={346} y={590} anker="middle" farbe={F.kupferHell}>
          plötzlich schlechter
        </Etikett>
      </Folge>
      <Folge ab={3.8}>
        <Unterzeile x={560} y={424} anker="middle">
          erholt sich oft
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
