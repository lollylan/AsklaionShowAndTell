import { Etikett, F, Folge, Unterzeile, Zeichnung, Zeiger } from './bausteine';
import { Uhr } from './kinder-mann-frau-teile';
import { Roehrchen } from './mann-teile';

/** Oben das Wie (morgens, nüchtern, zweimal), unten die Skala mit den Grenzen 8 und 12. */
export default function TestosteronmangelMessen() {
  return (
    <Zeichnung titel="Oben: Testosteron wird morgens zwischen sieben und zehn Uhr nüchtern gemessen, und zwar zweimal an verschiedenen Tagen. Unten eine Skala in Nanomol pro Liter: unter 8 deutlich niedrig, zwischen 8 und 12 ein Graubereich, in dem die Beschwerden zählen, ab 12 normal">
      <g transform="translate(130 130)">
        <Uhr r={62} />
      </g>
      <Etikett x={230} y={118}>
        morgens, nüchtern
      </Etikett>
      <Unterzeile x={230} y={154}>
        zwischen 7 und 10 Uhr
      </Unterzeile>

      <Folge ab={1}>
        <g transform="translate(100 296)">
          <Roehrchen />
        </g>
        <g transform="translate(160 296)">
          <Roehrchen />
        </g>
        <Etikett x={230} y={286}>
          zweimal messen
        </Etikett>
        <Unterzeile x={230} y={322}>
          an verschiedenen Tagen
        </Unterzeile>
      </Folge>

      <Folge ab={2.2}>
        <rect x="70" y="470" width="190" height="50" fill={F.kupfer} />
        <rect x="260" y="470" width="180" height="50" fill={F.kupferHell} />
        <rect x="440" y="470" width="210" height="50" fill={F.petrolHell} />
        <rect x="70" y="470" width="580" height="50" rx="4" fill="none" stroke={F.linie} strokeWidth="4" />
        <path d="M260 460 L260 530 M440 460 L440 530" stroke={F.linie} strokeWidth="4" strokeLinecap="round" />
        <Etikett x={260} y={566} anker="middle">
          8
        </Etikett>
        <Etikett x={440} y={566} anker="middle">
          12
        </Etikett>
        <Unterzeile x={650} y={600} anker="end">
          Nanomol pro Liter
        </Unterzeile>
        <Unterzeile x={165} y={448} anker="middle" farbe={F.kupferHell}>
          deutlich niedrig
        </Unterzeile>
        <Unterzeile x={545} y={448} anker="middle" farbe={F.linie}>
          normal
        </Unterzeile>
      </Folge>
      <Folge ab={3.4}>
        <Unterzeile x={350} y={410} anker="middle">
          Graubereich
        </Unterzeile>
        <Zeiger von={[350, 420]} nach={[350, 495]} />
        <Etikett x={360} y={670} anker="middle">
          hier zählen die Beschwerden
        </Etikett>
        <path d="M350 640 L350 540" stroke={F.leise} strokeWidth="2" strokeLinecap="round" />
      </Folge>
    </Zeichnung>
  );
}
