import { Etikett, F, Folge, KONTUR, Unterzeile, Wachsen, Zeichnung } from './bausteine';

const HERZ =
  'M0 -52 C-18 -94 -84 -90 -92 -30 C-100 32 -38 76 8 126 C62 76 112 26 100 -32 C90 -88 20 -94 0 -52 Z';

/** Virus als Kugel mit Stacheln. */
function Virus({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const stacheln = Array.from({ length: 10 }, (_, i) => {
    const w = (i / 10) * Math.PI * 2;
    return [Math.round(cx + Math.cos(w) * (r + 16)), Math.round(cy + Math.sin(w) * (r + 16)), Math.round(cx + Math.cos(w) * r), Math.round(cy + Math.sin(w) * r)];
  });
  return (
    <g>
      {stacheln.map(([x1, y1, x2, y2]) => (
        <g key={`${x1}-${y1}`}>
          <line x1={x2} y1={y2} x2={x1} y2={y1} stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
          <circle cx={x1} cy={y1} r="6" fill={F.kupferHell} stroke={F.linie} strokeWidth="2" />
        </g>
      ))}
      <circle cx={cx} cy={cy} r={r} fill={F.kupfer} stroke={F.linie} strokeWidth="4" />
    </g>
  );
}

/** Oben: Ein Virusinfekt greift auf den Herzmuskel über. Unten: kein Sport bei Infekt und Fieber. */
export default function HerzmuskelentzuendungUrsachen() {
  return (
    <Zeichnung titel="Oben: Viren von einer Erkältung, Grippe oder einem Magen-Darm-Infekt gelangen über das Blut zum Herzen, der Herzmuskel entzündet sich mit. Unten, hervorgehoben: Bei Infekt und Fieber kein Sport, denn Belastung erhöht das Risiko">
      {/* Virusinfekt */}
      <Virus cx={130} cy={170} r={46} />
      <Virus cx={212} cy={98} r={20} />
      <Etikett x={40} y={290}>
        Virusinfekt
      </Etikett>
      <Unterzeile x={40} y={322}>
        Erkältung, Grippe,
      </Unterzeile>
      <Unterzeile x={40} y={350}>
        Magen-Darm
      </Unterzeile>

      {/* Weg zum Herzen */}
      <Wachsen d="M250 170 C310 130 370 130 420 162" farbe={F.kupferHell} breite={6} dauer={1.6} ab={0.6} />
      <path d="M404 140 L422 163 L394 170" fill="none" stroke={F.kupferHell} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Herz */}
      <g transform="translate(540 160)">
        <path d={HERZ} {...KONTUR} fill={F.petrolHell} />
        <Folge ab={2.0} von={0} dauer={2}>
          <g fill={F.kupfer}>
            <ellipse cx="-58" cy="-20" rx="22" ry="34" />
            <ellipse cx="56" cy="-16" rx="24" ry="32" />
            <ellipse cx="6" cy="62" rx="28" ry="26" />
          </g>
          <path d={HERZ} {...KONTUR} />
        </Folge>
      </g>
      <Etikett x={690} y={322} anker="end" farbe={F.kupferHell}>
        Herzmuskel
      </Etikett>
      <Unterzeile x={690} y={350} anker="end">
        entzündet sich mit
      </Unterzeile>

      {/* Kein Sport bei Infekt */}
      <Folge ab={3.6}>
        <rect x="30" y="404" width="660" height="286" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
        {/* Läufer, durchgestrichen */}
        <g transform="translate(34 0)">
          <g transform="translate(150 548) scale(0.8) translate(-152 -543)">
          <circle cx="168" cy="464" r="22" {...KONTUR} fill={F.petrol} />
          <path d="M160 494 L140 560 L176 590 L164 644 M140 560 L104 588 L72 580 M156 508 L204 532 L232 512 M156 508 L116 522 L100 552" {...KONTUR} strokeWidth={10} />
          </g>
          <circle cx="150" cy="548" r="106" fill="none" stroke={F.kupfer} strokeWidth="8" />
          <line x1="76" y1="472" x2="224" y2="624" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
        </g>
        {/* Fieberthermometer */}
        <rect x="560" y="440" width="26" height="150" rx="13" {...KONTUR} fill={F.creme} />
        <circle cx="573" cy="608" r="26" {...KONTUR} fill={F.kupfer} />
        <rect x="567" y="492" width="12" height="104" fill={F.kupfer} />
        <path d="M600 470 L618 470 M600 500 L618 500 M600 530 L618 530" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={424} y={520} anker="middle" farbe={F.kupferHell}>
          Kein Sport
        </Etikett>
        <Etikett x={424} y={554} anker="middle" farbe={F.kupferHell}>
          bei Infekt
        </Etikett>
        <Unterzeile x={424} y={592} anker="middle">
          und bei Fieber
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
