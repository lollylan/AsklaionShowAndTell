import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const RASEN =
  'M60 560 L72 520 L84 596 L96 524 L108 598 L120 518 L132 594 L144 522 L156 600 L168 520 L180 596 L192 524 L204 598 L216 520 L228 594 L240 560';
const RUHIG =
  'M400 560 L420 560 Q428 548 436 560 L446 560 L450 568 L456 506 L462 576 L466 560 L478 560 Q490 540 502 560 L540 560 Q548 548 556 560 L566 560 L570 568 L576 506 L582 576 L586 560 L598 560 Q610 540 622 560 L660 560';

/** Oben die Abfrage des Schrittmachers und die Batterie, unten der Defibrillator: Herzrasen, Schock, ruhiger Schlag. */
export default function HerzschrittmacherKontrollen() {
  return (
    <Zeichnung titel="Oben: Der Schrittmacher wird von außen abgefragt, meist alle sechs bis zwölf Monate; dabei sieht man den Stand der Batterie, die viele Jahre hält. Unten der Defibrillator: Bei lebensgefährlichem Herzrasen gibt er einen Stromstoß ab, danach schlägt das Herz wieder ruhig">
      {/* Abfrage: Gerät unter der Haut, Abfragekopf darüber */}
      <rect x="84" y="150" width="100" height="70" rx="30" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <path d="M112 190 L128 190 L134 176 L144 204 L150 190 L164 190" fill="none" stroke={F.kupfer} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 132 Q134 112 228 132" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      <rect x="86" y="62" width="96" height="44" rx="20" {...KONTUR} fill={F.petrolHell} />
      <path d="M182 84 Q226 84 240 52" {...KONTUR} />
      <Folge ab={0.6} von={0}>
        <path d="M114 118 Q134 128 154 118 M104 128 Q134 144 164 128" fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" />
      </Folge>
      <Etikett x={134} y={266} anker="middle">
        Kontrolle
      </Etikett>
      <Unterzeile x={134} y={298} anker="middle">
        alle 6 bis 12 Monate
      </Unterzeile>

      {/* Batterie */}
      <rect x="420" y="96" width="210" height="96" rx="14" {...KONTUR} fill={F.tief} />
      <rect x="630" y="122" width="16" height="44" rx="5" fill={F.linie} />
      <Wachsen d="M436 144 L580 144" farbe={F.petrolHell} breite={68} dauer={2} ab={1.2} kappe="butt" />
      <Etikett x={530} y={266} anker="middle">
        Batterie
      </Etikett>
      <Unterzeile x={530} y={298} anker="middle">
        hält viele Jahre
      </Unterzeile>

      {/* Defibrillator */}
      <Folge ab={3.4}>
        <rect x="30" y="356" width="660" height="330" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        <Etikett x={360} y={404} anker="middle" farbe={F.kupferHell}>
          Defibrillator (ICD)
        </Etikett>
        <Unterzeile x={360} y={436} anker="middle">
          kann zusätzlich einen Schock abgeben
        </Unterzeile>
        <path d={RASEN} fill="none" stroke={F.kupferHell} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <Unterzeile x={150} y={650} anker="middle">
          Herzrasen
        </Unterzeile>
        {/* Blitz */}
        <path d="M330 486 L296 566 L324 566 L306 632 L358 544 L328 544 L350 486 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
        <Pfeil d="M256 560 L280 560" farbe={F.leise} breite={4} />
        <Pfeil d="M364 560 L390 560" farbe={F.leise} breite={4} />
        <path d={RUHIG} fill="none" stroke={F.linie} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <Unterzeile x={530} y={650} anker="middle">
          wieder ruhig
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
