import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Zuzahlung: 10 Prozent der Kosten plus fester Betrag je Verordnung; darunter die Ausnahmen.

export default function HeilmittelverordnungZuzahlung() {
  return (
    <Zeichnung titel="Zuzahlung bei Heilmitteln: 10 Prozent der Behandlungskosten und dazu ein fester Betrag je Verordnung, ab 2027 15 Euro, bis Ende 2026 10 Euro. Unter 18 Jahren fällt keine Zuzahlung an. Im Jahr höchstens 2 Prozent der Bruttoeinnahmen, bei schwerer chronischer Erkrankung 1 Prozent.">
      <Etikett x={360} y={70} anker="middle">
        Ihre Zuzahlung
      </Etikett>

      {/* 10 Prozent */}
      <circle cx="190" cy="220" r="96" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
      <path d="M190 220 L190 124 A96 96 0 0 1 246.4 142.3 Z" fill={F.kupfer} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      <text x="190" y="262" textAnchor="middle" fontSize="44" fontWeight="700" fill={F.linie}>
        10 %
      </text>
      <Unterzeile x={190} y={356} anker="middle" farbe={F.linie}>
        der Kosten
      </Unterzeile>

      <Folge ab={1}>
        <path d="M340 220 L380 220 M360 200 L360 240" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
      </Folge>

      {/* fester Betrag */}
      <Folge ab={1.6}>
        <rect x="440" y="130" width="180" height="180" rx="14" fill={F.creme} stroke={F.linie} strokeWidth="4" />
        <rect x="462" y="152" width="90" height="12" rx="5" fill={F.petrol} />
        <text x="530" y="250" textAnchor="middle" fontSize="44" fontWeight="700" fill={F.tief}>
          15 €
        </text>
        <Unterzeile x={530} y={356} anker="middle" farbe={F.linie}>
          je Verordnung
        </Unterzeile>
        <Unterzeile x={530} y={386} anker="middle">
          bis Ende 2026: 10 €
        </Unterzeile>
      </Folge>

      <line x1="60" y1="430" x2="660" y2="430" stroke={F.leise} strokeWidth="2" strokeDasharray="4 10" strokeLinecap="round" />

      {/* Ausnahmen */}
      <Folge ab={2.6}>
        <g transform="translate(110 510)" {...KONTUR}>
          <circle cx="0" cy="-24" r="12" fill={F.petrolHell} />
          <path d="M0 -12 L0 14 M-14 -2 L14 -2 M-10 34 L0 14 L10 34" />
        </g>
        <Etikett x={170} y={506}>
          Unter 18 Jahren
        </Etikett>
        <Unterzeile x={170} y={536}>
          keine Zuzahlung
        </Unterzeile>
      </Folge>
      <Folge ab={3.4}>
        <g transform="translate(110 630)">
          <rect x="-34" y="-30" width="68" height="60" rx="8" {...KONTUR} fill={F.petrol} />
          <path d="M-34 -10 L34 -10" {...KONTUR} />
          <path className="zeichnung__aufrecht" d="M-14 10 L-4 20 L16 0" {...KONTUR} stroke={F.kupferHell} />
        </g>
        <Etikett x={170} y={626}>
          Höchstens 2 % im Jahr
        </Etikett>
        <Unterzeile x={170} y={656}>
          chronisch krank: 1 %, dann befreit
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
