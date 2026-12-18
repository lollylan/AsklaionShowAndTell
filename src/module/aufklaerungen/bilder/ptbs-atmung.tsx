import { Etikett, F, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

/**
 * Ruhig atmen zum Mitmachen: Der Kreis wird in vier Sekunden groß (ein) und in sechs Sekunden
 * klein (aus). Unten zwei Hilfen bei einem Flashback: Füße auf den Boden, umschauen und benennen.
 */
export default function PtbsAtmung() {
  return (
    <Zeichnung titel="Ein Kreis zum Mitatmen: links ein Pfeil nach oben, einatmen, langsam; rechts ein Pfeil nach unten, ausatmen, noch langsamer. Darunter: Bei einem Flashback die Füße fest auf den Boden stellen und sich umschauen und benennen, was man sieht">
      {/* Atemkreis */}
      <g className="ptbs-atmung-form">
        <circle cx="360" cy="250" r="110" fill={F.petrolHell} stroke={F.linie} strokeWidth="5" />
        <circle cx="360" cy="250" r="70" fill={F.petrol} opacity="0.6" />
      </g>
      <Pfeil d="M249 350 A150 150 0 0 1 309 109" farbe={F.leise} />
      <Pfeil d="M411 109 A150 150 0 0 1 471 350" farbe={F.leise} />
      <Etikett x={40} y={232}>
        einatmen
      </Etikett>
      <Unterzeile x={40} y={264}>
        langsam
      </Unterzeile>
      <Etikett x={680} y={232} anker="end">
        ausatmen
      </Etikett>
      <Unterzeile x={680} y={264} anker="end">
        noch langsamer
      </Unterzeile>

      {/* Bei einem Flashback */}
      <rect x="40" y="450" width="640" height="236" rx="22" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="4" />
      <Etikett x={360} y={494} anker="middle" farbe={F.kupferHell}>
        Bei einem Flashback
      </Etikett>
      {/* Füße auf dem Boden */}
      <g transform="translate(200 570)">
        {[-30, 30].map((x) => (
          <g key={x} transform={`translate(${x} 8)`}>
            <ellipse cx="0" cy="0" rx="17" ry="30" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
            {[-12, -4, 4, 12].map((t, k) => (
              <circle key={t} cx={(x < 0 ? -1 : 1) * t * 0.9} cy={-40 + Math.abs(k - 1.5) * 3} r={k === (x < 0 ? 3 : 0) ? 6 : 4.5} fill={F.petrol} stroke={F.linie} strokeWidth="2" />
            ))}
          </g>
        ))}
        <path d="M-80 42 L80 42" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
      </g>
      <Unterzeile x={200} y={660} anker="middle">
        Füße fest auf den Boden
      </Unterzeile>
      {/* Auge: umschauen */}
      <g transform="translate(520 566)">
        <path d="M-60 0 Q0 -46 60 0 Q0 46 -60 0 Z" {...KONTUR} fill={F.creme} />
        <circle cx="0" cy="0" r="18" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <circle cx="0" cy="0" r="7" fill={F.tief} />
      </g>
      <Unterzeile x={520} y={660} anker="middle">
        umschauen und benennen
      </Unterzeile>
    </Zeichnung>
  );
}
