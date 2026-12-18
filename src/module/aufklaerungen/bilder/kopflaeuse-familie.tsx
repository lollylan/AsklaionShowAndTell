import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Person } from './haut-infekte-teile';

const FAMILIE: [number, number, string][] = [
  [120, 1, F.kupfer],
  [280, 0.82, F.petrolHell],
  [440, 1, F.petrol],
  [600, 0.82, F.petrolHell],
];

/** Alle in der Familie kontrollieren; Kita und Schule Bescheid geben, nach der ersten Behandlung wieder hin. */
export default function KopflaeuseFamilie() {
  return (
    <Zeichnung titel="Oben vier Familienmitglieder, über jedem Kopf eine Lupe: alle werden kontrolliert, behandelt wird nur, wer Läuse hat. Unten ein Haus für Kita und Schule: Bescheid geben; nach der ersten Behandlung darf das Kind wieder hin">
      {FAMILIE.map(([x, s, haar], i) => (
        <Folge key={x} ab={0.4 + i * 0.5}>
          <g transform={`translate(${x} ${200 + (1 - s) * 90})`}>
            <Person s={s} haar={haar} />
          </g>
          <g transform={`translate(${x + 44} ${120 + (1 - s) * 90})`}>
            <circle cx="0" cy="0" r="18" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="4" />
            <path d="M13 13 L28 28" stroke={F.linie} strokeWidth="6" strokeLinecap="round" />
          </g>
        </Folge>
      ))}
      <Etikett x={360} y={370} anker="middle">
        alle kontrollieren
      </Etikett>
      <Unterzeile x={360} y={402} anker="middle">
        behandeln nur bei Läusen
      </Unterzeile>

      <Folge ab={2.6}>
        <path d="M80 680 L80 540 L180 470 L280 540 L280 680 Z" {...KONTUR} fill={F.petrol} />
        <rect x="160" y="610" width="40" height="70" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
        <rect x="104" y="560" width="36" height="32" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <rect x="220" y="560" width="36" height="32" fill={F.petrolHell} stroke={F.linie} strokeWidth="3" />
        <path d="M180 470 L180 432 L218 444 L180 456" fill={F.kupfer} stroke={F.linie} strokeWidth="3" strokeLinejoin="round" />
        <Etikett x={330} y={520}>
          Kita und Schule
        </Etikett>
        <Unterzeile x={330} y={554}>
          Bescheid geben
        </Unterzeile>
        <Unterzeile x={330} y={616}>
          nach der ersten Behandlung
        </Unterzeile>
        <Unterzeile x={330} y={646}>
          wieder hingehen
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
