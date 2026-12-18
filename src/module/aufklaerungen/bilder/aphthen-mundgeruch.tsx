import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';

/** Heruntergezogene Unterlippe mit einer Aphthe, rechts vergrößert unter der Lupe. */
export default function AphthenMundgeruch() {
  return (
    <Zeichnung titel="Die Unterlippe ist heruntergezogen, auf ihrer Innenseite sitzt eine kleine runde Aphthe. Rechts unter der Lupe vergrößert: weißlich-gelber Belag in der Mitte, roter Rand außen">
      {/* Untere Zähne und Zahnfleisch */}
      <path d="M80 250 L380 250 L380 290 L80 290 Z" fill={F.petrol} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={92 + i * 47} y={206} width="40" height="56" rx="10" fill={F.creme} stroke={F.linie} strokeWidth="3" />
      ))}
      <path d="M80 270 Q230 300 380 270" fill="none" stroke={F.petrolHell} strokeWidth="14" strokeLinecap="round" />
      {/* Innenseite der Unterlippe */}
      <path d="M70 284 C70 470 390 470 390 284 Z" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" strokeLinejoin="round" />
      {/* kleine Aphthe */}
      <ellipse cx="200" cy="360" rx="17" ry="13" fill={F.creme} stroke={F.kupfer} strokeWidth="6" />

      <Folge ab={0.8}>
        <path d="M214 348 L440 270 M214 372 L440 490" stroke={F.leise} strokeWidth="2" strokeDasharray="6 8" />
        <line x1="612" y1="472" x2="676" y2="536" stroke={F.linie} strokeWidth="18" strokeLinecap="round" />
        <circle cx="520" cy="380" r="130" fill={F.petrolHell} stroke={F.linie} strokeWidth="6" />
        <g className="aphthen-mundgeruch-aphthe-form">
          <ellipse cx="520" cy="380" rx="74" ry="56" fill={F.kupfer} />
          <ellipse cx="520" cy="380" rx="52" ry="36" fill={F.creme} />
        </g>
      </Folge>

      <Etikett x={40} y={90}>
        Aphthe
      </Etikett>
      <Unterzeile x={40} y={122}>
        klein, rund, schmerzhaft
      </Unterzeile>

      <Folge ab={1.8}>
        <Etikett x={690} y={190} anker="end">
          weißlicher Belag
        </Etikett>
        <Zeiger von={[600, 204]} nach={[528, 372]} />
        <Etikett x={690} y={600} anker="end" farbe={F.kupferHell}>
          roter Rand
        </Etikett>
        <Zeiger von={[560, 576]} nach={[500, 430]} />
      </Folge>

      <Unterzeile x={40} y={560}>
        heilt meist in ein
      </Unterzeile>
      <Unterzeile x={40} y={588}>
        bis zwei Wochen ab
      </Unterzeile>
    </Zeichnung>
  );
}
