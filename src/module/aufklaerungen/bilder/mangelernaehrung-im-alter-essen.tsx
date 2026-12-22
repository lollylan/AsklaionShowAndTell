import { Etikett, F, Folge, KONTUR, Pfeil, Unterzeile, Zeichnung } from './bausteine';

// Essen anreichern und über den Tag verteilen: In die Schüssel kommen Sahne und Butter, Öl,
// Käse und Ei, Nussmus (erscheinen nacheinander). Darunter fünf kleine Teller statt drei großer.

const ZUTATEN: { x: number; y: number; text: string; d: string }[] = [
  { x: 130, y: 210, text: 'Sahne, Butter', d: 'M242 252 Q272 264 294 298' },
  { x: 130, y: 370, text: 'Öl', d: 'M242 388 L262 374' },
  { x: 590, y: 210, text: 'Käse, Ei', d: 'M478 252 Q448 264 426 298' },
  { x: 590, y: 370, text: 'Nussmus', d: 'M478 388 L458 374' },
];

const TELLER = [120, 240, 360, 480, 600];

export default function MangelernaehrungImAlterEssen() {
  return (
    <Zeichnung titel="Essen anreichern: Sahne, Butter, Öl, Käse, Ei oder Nussmus in Suppe, Brei und Soße bringen mehr Energie bei gleicher Portion. Besser oft und klein essen als selten und viel.">
      <Etikett x={360} y={80} anker="middle">
        Anreichern
      </Etikett>
      <Unterzeile x={360} y={112} anker="middle">
        mehr Energie, gleiche Portion
      </Unterzeile>

      {/* Schüssel */}
      <path d="M250 330 L470 330 C470 410 420 440 360 440 C300 440 250 410 250 330 Z" {...KONTUR} fill={F.petrol} />
      <ellipse cx="360" cy="330" rx="110" ry="24" {...KONTUR} fill={F.kupferHell} />
      <path d="M320 440 L400 440" {...KONTUR} strokeWidth="8" />
      <path d="M330 300 q-10 -18 0 -34 M360 296 q-10 -18 0 -34 M390 300 q-10 -18 0 -34" stroke={F.leise} strokeWidth="3" strokeLinecap="round" fill="none" />

      {ZUTATEN.map((z, i) => (
        <Folge key={z.text} ab={0.6 + i * 1}>
          <rect x={z.x - 106} y={z.y - 2} width="212" height="52" rx="26" {...KONTUR} fill={F.petrolDunkel} stroke={F.kupfer} />
          <Etikett x={z.x} y={z.y + 33} anker="middle">
            {z.text}
          </Etikett>
          <Pfeil d={z.d} farbe={F.kupferHell} breite={4} />
        </Folge>
      ))}

      {/* Fünf kleine Mahlzeiten */}
      <path d="M60 540 L660 540" stroke={F.leise} strokeWidth="3" strokeLinecap="round" />
      {TELLER.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={540} r={i % 2 === 0 ? 40 : 28} {...KONTUR} fill={F.creme} />
          <circle cx={x} cy={540} r={i % 2 === 0 ? 22 : 14} fill={F.kupferHell} />
        </g>
      ))}
      <Etikett x={360} y={640} anker="middle" farbe={F.kupferHell}>
        Oft und klein essen
      </Etikett>
      <Unterzeile x={360} y={672} anker="middle">
        Zwischenmahlzeiten zählen mit
      </Unterzeile>
    </Zeichnung>
  );
}
