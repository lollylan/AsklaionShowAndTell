import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Den Plan aktuell halten: mitnehmen, Selbstgekauftes eintragen lassen, alten Plan wegwerfen.

function Blatt({ x, y, alt = false }: { x: number; y: number; alt?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={alt ? 0.75 : 1}>
      <rect x="-60" y="-78" width="120" height="156" rx="8" fill={F.creme} stroke={F.linie} strokeWidth="4" />
      <rect x="-44" y="-62" width="52" height="10" rx="4" fill={F.petrol} />
      <rect x="22" y="-66" width="24" height="24" rx="3" fill={F.tief} />
      {[-26, -2, 22, 46].map((dy) => (
        <line key={dy} x1="-44" y1={dy} x2="44" y2={dy} stroke={F.leise} strokeWidth="6" strokeLinecap="round" />
      ))}
    </g>
  );
}

export default function MedikationsplanAktuell() {
  return (
    <Zeichnung titel="Den Medikationsplan aktuell halten: zu jedem Arztbesuch, in die Apotheke und ins Krankenhaus mitnehmen, auch selbst gekaufte Mittel eintragen lassen und den alten Ausdruck wegwerfen, wenn es einen neuen gibt.">
      {/* 1 Mitnehmen */}
      <Blatt x={130} y={150} />
      <Pfeil d="M204 150 L262 150" farbe={F.leise} />
      <g transform="translate(250 150)">
        <path d="M40 40 L40 -14 L80 -44 L120 -14 L120 40 Z" {...KONTUR} fill={F.petrol} />
        <path d="M80 -8 L80 24 M64 8 L96 8" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
      </g>
      <Etikett x={400} y={140}>
        Immer mitnehmen
      </Etikett>
      <Unterzeile x={400} y={172}>
        Praxis, Apotheke, Klinik
      </Unterzeile>

      {/* 2 Selbstgekauftes */}
      <Folge ab={1.2}>
        <g transform="translate(130 380)">
          <rect x="-56" y="-30" width="76" height="66" rx="8" {...KONTUR} fill={F.petrol} />
          <path d="M-56 -8 L20 -8" {...KONTUR} />
          <ellipse cx="46" cy="16" rx="26" ry="13" {...KONTUR} fill={F.kupferHell} transform="rotate(-30 46 16)" />
          <path d="M-30 -50 C-44 -64 -24 -78 -18 -58 C-4 -74 8 -54 -8 -46 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        </g>
        <Pfeil d="M204 380 L262 380" farbe={F.kupfer} />
        <Blatt x={330} y={380} />
        <path d="M286 426 L374 426" stroke={F.kupfer} strokeWidth="6" strokeLinecap="round" />
        <Etikett x={420} y={370}>
          Auch ohne Rezept
        </Etikett>
        <Unterzeile x={420} y={402}>
          Schmerzmittel, Pflanzliches,
        </Unterzeile>
        <Unterzeile x={420} y={428}>
          Vitamine eintragen lassen
        </Unterzeile>
      </Folge>

      {/* 3 Alter Plan weg */}
      <Folge ab={2.4}>
        <Blatt x={130} y={600} alt />
        <path d="M56 690 L204 510" stroke={F.kupfer} strokeWidth="8" strokeLinecap="round" />
        <Pfeil d="M224 600 L282 600" farbe={F.leise} />
        <Blatt x={370} y={600} />
        <Etikett x={460} y={590}>
          Neuer Ausdruck
        </Etikett>
        <Unterzeile x={460} y={622}>
          den alten wegwerfen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
