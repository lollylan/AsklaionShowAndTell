import { Etikett, F, KONTUR, Unterzeile, Zeichnung, Zeiger } from './bausteine';

// Warnzeichen beim Pseudokrupp: Oberkörper eines Kindes von vorn, die Haut zwischen den Rippen
// und über dem Brustbein zieht sich beim Einatmen ein, die Lippen sind bläulich. Unten der Notruf.
// In Bewegung treten die Einziehungen im ruhigen Atemtakt hervor (Klasse in bewegung-infekte-atemwege.css).

const RIPPEN = [322, 372, 422, 472];

export default function PseudokruppWarnzeichen() {
  return (
    <Zeichnung titel="Oberkörper eines Kindes von vorn mit den Warnzeichen bei Pseudokrupp: Die Haut zwischen den Rippen und über dem Brustbein zieht sich bei jedem Atemzug nach innen, die Lippen sind bläulich, das Pfeifen beim Einatmen hört auch in Ruhe nicht auf, das Kind wird still und schläfrig. Dann sofort den Rettungsdienst rufen.">
      {/* Rumpf */}
      <path d="M118 290 C150 250 200 246 226 244 L226 214 L274 214 L274 244 C300 246 350 250 382 290 L372 540 L128 540 Z" {...KONTUR} fill={F.petrol} />
      {/* Kopf */}
      <circle cx="250" cy="140" r="78" {...KONTUR} fill={F.creme} />
      <circle cx="222" cy="126" r="6" fill={F.petrolDunkel} />
      <circle cx="278" cy="126" r="6" fill={F.petrolDunkel} />
      <ellipse cx="250" cy="176" rx="18" ry="9" fill={F.petrolHell} stroke={F.petrolDunkel} strokeWidth="3" />
      {/* Brustbein und Rippen */}
      <path d="M250 286 L250 500" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
      {RIPPEN.map((y) => (
        <path key={y} d={`M242 ${y} Q196 ${y - 14} 150 ${y + 16} M258 ${y} Q304 ${y - 14} 350 ${y + 16}`} stroke={F.leise} strokeWidth="4" strokeLinecap="round" fill="none" />
      ))}
      {/* Einziehungen */}
      <g className="pseudokrupp-warnzeichen-einziehung" fill={F.kupfer}>
        <ellipse cx="250" cy="262" rx="20" ry="11" />
        {RIPPEN.slice(0, 3).map((y) => (
          <g key={y}>
            <ellipse cx="192" cy={y + 24} rx="34" ry="9" transform={`rotate(-8 192 ${y + 24})`} />
            <ellipse cx="308" cy={y + 24} rx="34" ry="9" transform={`rotate(8 308 ${y + 24})`} />
          </g>
        ))}
      </g>

      <Etikett x={420} y={150}>
        Lippen bläulich
      </Etikett>
      <Zeiger von={[412, 142]} nach={[272, 176]} />

      <Etikett x={420} y={330} farbe={F.kupferHell}>
        Haut zieht sich ein
      </Etikett>
      <Unterzeile x={420} y={362}>
        zwischen den Rippen,
      </Unterzeile>
      <Unterzeile x={420} y={390}>
        über dem Brustbein
      </Unterzeile>
      <Zeiger von={[412, 322]} nach={[330, 346]} />

      <Unterzeile x={420} y={456}>
        Pfeifen auch in Ruhe
      </Unterzeile>
      <Unterzeile x={420} y={500}>
        still und schläfrig
      </Unterzeile>

      <circle cx="120" cy="628" r="52" fill={F.kupfer} />
      <text x="120" y="640" textAnchor="middle" fontSize="34" fontWeight="700" fill={F.creme}>
        112
      </text>
      <Etikett x={200} y={620}>
        Rettungsdienst rufen
      </Etikett>
      <Unterzeile x={200} y={652}>
        nicht abwarten, nicht selbst fahren
      </Unterzeile>
    </Zeichnung>
  );
}
