import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

// Dauermedikamente auf Reisen: oben links das Handgepäck (dort gehören sie hin), rechts der
// aufgegebene Koffer (kann verloren gehen, im Frachtraum wird es kalt). Unten der Vorrat: genug
// für die ganze Reise und dazu eine Reserve. In Bewegung erscheint die Reserve zuletzt.

function Kapsel({ x, y, farbe }: { x: number; y: number; farbe: string }) {
  return (
    <g>
      <rect x={x - 12} y={y - 24} width="24" height="48" rx="12" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      <path d={`M${x - 12} ${y} L${x - 12} ${y + 12} A12 12 0 0 0 ${x + 12} ${y + 12} L${x + 12} ${y} Z`} fill={farbe} stroke={F.linie} strokeWidth="3" />
    </g>
  );
}

export default function ReiseapothekeHandgepaeck() {
  return (
    <Zeichnung titel="Wichtige Medikamente gehören ins Handgepäck, nicht in den aufgegebenen Koffer: Der Koffer kann verloren gehen, und im Frachtraum kann es sehr kalt werden. Darunter der Vorrat: genug für die ganze Reise und dazu eine Reserve.">
      {/* Rucksack als Handgepäck */}
      <path d="M150 130 Q150 84 190 84 Q230 84 230 130" {...KONTUR} strokeWidth="7" />
      <rect x="110" y="120" width="160" height="200" rx="40" {...KONTUR} fill={F.petrolHell} />
      <rect x="134" y="216" width="112" height="76" rx="12" {...KONTUR} fill={F.petrol} />
      <Kapsel x={172} y={176} farbe={F.kupfer} />
      <Kapsel x={208} y={176} farbe={F.kupfer} />
      <g className="zeichnung__aufrecht">
        <circle cx="270" cy="124" r="24" fill={F.kupfer} stroke={F.linie} strokeWidth="3" />
        <path d="M258 125 L267 135 L283 115" {...KONTUR} strokeWidth="5" />
      </g>
      <Etikett x={190} y={366} anker="middle" farbe={F.kupferHell}>
        Handgepäck
      </Etikett>
      <Unterzeile x={190} y={396} anker="middle">
        wichtige Medikamente
      </Unterzeile>

      {/* Koffer */}
      <path d="M500 130 L500 96 L560 96 L560 130" {...KONTUR} strokeWidth="7" />
      <rect x="430" y="128" width="200" height="180" rx="16" {...KONTUR} fill={F.petrol} />
      <path d="M480 128 L480 308 M580 128 L580 308" stroke={F.linie} strokeWidth="3" />
      <rect x="452" y="308" width="24" height="14" rx="4" fill={F.linie} />
      <rect x="584" y="308" width="24" height="14" rx="4" fill={F.linie} />
      {/* Schneeflocke: Kälte im Frachtraum */}
      {[0, 60, 120].map((w) => (
        <path key={w} d="M530 182 L530 254 M530 196 l-10 -10 M530 196 l10 -10 M530 240 l-10 10 M530 240 l10 10" stroke={F.creme} strokeWidth="4" strokeLinecap="round" transform={`rotate(${w} 530 218)`} />
      ))}
      <Etikett x={530} y={366} anker="middle">
        Koffer
      </Etikett>
      <Unterzeile x={530} y={396} anker="middle">
        kann fehlen, wird kalt
      </Unterzeile>

      <path d="M60 436 L660 436" stroke={F.leise} strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round" />

      {/* Vorrat */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <Kapsel key={i} x={90 + i * 56} y={520} farbe={F.petrolHell} />
      ))}
      <path d="M72 566 L444 566" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      <Etikett x={258} y={606} anker="middle">
        Für die ganze Reise
      </Etikett>
      <Folge ab={1.6} von={0}>
        {[7, 8, 9].map((i) => (
          <Kapsel key={i} x={104 + i * 56} y={520} farbe={F.kupfer} />
        ))}
        <path d="M478 566 L626 566" stroke={F.kupferHell} strokeWidth="3" strokeLinecap="round" />
        <Etikett x={552} y={606} anker="middle" farbe={F.kupferHell}>
          Reserve
        </Etikett>
      </Folge>
      <Unterzeile x={360} y={672} anker="middle">
        Kühlpflichtiges in die Isoliertasche
      </Unterzeile>
    </Zeichnung>
  );
}
