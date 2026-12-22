import { Etikett, F, Fluss, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Weg des E-Rezepts: Praxis – sicherer Server – Apotheke. Unten die drei Wege zum Einlösen.

const HIN = 'M150 330 C160 230 230 190 290 190';
const HER = 'M430 190 C490 190 560 230 570 330';

export default function ERezeptUndEpa() {
  return (
    <Zeichnung spiegelbar titel="Der Weg des E-Rezepts: Die Praxis speichert das Rezept auf einem sicheren Server, die Apotheke ruft es von dort ab. Eingelöst wird es mit der Gesundheitskarte, einer App oder einem Ausdruck.">
      {/* Server als Wolke */}
      <path
        d="M290 230 C250 230 244 184 282 176 C282 132 344 118 364 152 C398 128 446 152 436 190 C470 196 466 230 436 230 Z"
        {...KONTUR}
        fill={F.petrolDunkel}
      />
      <g transform="translate(360 196)">
        <rect x="-17" y="-6" width="34" height="26" rx="5" fill={F.kupfer} />
        <path d="M-10 -6 L-10 -16 A10 10 0 0 1 10 -16 L10 -6" fill="none" stroke={F.kupfer} strokeWidth="5" />
      </g>
      <Etikett x={360} y={88} anker="middle">
        Sicherer Server
      </Etikett>

      {/* Praxis */}
      <g transform="translate(150 420)">
        <path d="M-70 60 L-70 -24 L0 -74 L70 -24 L70 60 Z" {...KONTUR} fill={F.petrol} />
        <path d="M0 -26 L0 26 M-26 0 L26 0" stroke={F.linie} strokeWidth="11" strokeLinecap="round" />
      </g>
      <Etikett x={150} y={524} anker="middle">
        Praxis
      </Etikett>

      {/* Apotheke */}
      <g transform="translate(570 420)">
        <path d="M-70 60 L-70 -24 L0 -74 L70 -24 L70 60 Z" {...KONTUR} fill={F.petrol} />
        <path d="M-24 34 L0 -26 L24 34 M-13 10 L13 10" {...KONTUR} strokeWidth="9" />
      </g>
      <Etikett x={570} y={524} anker="middle">
        Apotheke
      </Etikett>

      <Pfeil d={HIN} farbe={F.leise} />
      <Pfeil d={HER} farbe={F.leise} />
      <Fluss d={HIN} farbe={F.kupferHell} dauer={1.2} />
      <Fluss d={HER} farbe={F.kupferHell} dauer={1.2} ab={0.6} />

      {/* Wege zum Einlösen */}
      <Folge ab={1.6}>
        <line x1="60" y1="570" x2="660" y2="570" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />
        <g className="zeichnung__aufrecht">
          <rect x="90" y="606" width="70" height="46" rx="7" {...KONTUR} fill={F.petrolHell} />
          <rect x="100" y="620" width="18" height="14" rx="3" fill={F.kupferHell} />
          <rect x="338" y="596" width="40" height="66" rx="7" {...KONTUR} fill={F.petrolHell} />
          <rect x="552" y="596" width="50" height="66" rx="5" fill={F.creme} stroke={F.linie} strokeWidth="4" />
          <rect x="564" y="608" width="26" height="26" rx="2" fill={F.tief} />
        </g>
        <Unterzeile x={125} y={692} anker="middle" farbe={F.linie}>
          Kassenkarte
        </Unterzeile>
        <Unterzeile x={358} y={692} anker="middle" farbe={F.linie}>
          App
        </Unterzeile>
        <Unterzeile x={577} y={692} anker="middle" farbe={F.linie}>
          Ausdruck
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
