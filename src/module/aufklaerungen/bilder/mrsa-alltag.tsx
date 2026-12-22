import { Etikett, F, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Hand, Handtuch, Person } from './haut-infekte-teile';
import { Haken, Wasserhahn } from './infekte-darm-keime-teile';

// Oben, was im Alltag erlaubt bleibt (Nähe, Besuch, Einkaufen); unten, worauf es ankommt
// (Hände waschen, eigenes Handtuch, Wunden abdecken) und der Hinweis, Bescheid zu sagen.

const SPALTEN = [130, 360, 590];

export default function MrsaAlltag() {
  const [a, b, c] = SPALTEN;
  return (
    <Zeichnung titel="Alltag mit einem widerstandsfähigen Keim: Umarmen, Besuch und Einkaufen bleiben erlaubt. Wichtig sind gründliches Händewaschen, eigenes Handtuch und abgedeckte Wunden. In Praxis und Klinik immer Bescheid sagen.">
      <Haken x={58} y={54} r={18} />
      <Etikett x={90} y={63}>
        Das bleibt erlaubt
      </Etikett>

      {/* Zwei Menschen nah beieinander */}
      <g transform={`translate(${a - 28} 142)`}>
        <Person s={0.7} />
      </g>
      <g transform={`translate(${a + 28} 142)`}>
        <Person s={0.7} haar={F.kupferHell} />
      </g>
      {/* Haus */}
      <path d={`M${b - 62} 170 L${b} 112 L${b + 62} 170 L${b + 62} 232 L${b - 62} 232 Z`} {...KONTUR} fill={F.petrol} />
      <rect x={b - 16} y="184" width="32" height="48" rx="4" fill={F.tief} stroke={F.linie} strokeWidth="3" />
      {/* Einkaufstasche */}
      <path d={`M${c - 52} 150 L${c + 52} 150 L${c + 44} 232 L${c - 44} 232 Z`} {...KONTUR} fill={F.petrolHell} />
      <path d={`M${c - 24} 150 C${c - 24} 104 ${c + 24} 104 ${c + 24} 150`} {...KONTUR} />

      <Etikett x={a} y={282} anker="middle">
        Umarmen
      </Etikett>
      <Etikett x={b} y={282} anker="middle">
        Besuch
      </Etikett>
      <Etikett x={c} y={282} anker="middle">
        Einkaufen
      </Etikett>

      <path d="M60 322 L660 322" stroke={F.leise} strokeWidth="2" strokeDasharray="5 8" />
      <Etikett x={50} y={368} farbe={F.kupferHell}>
        Darauf kommt es an
      </Etikett>

      {/* Hände waschen */}
      <g transform={`translate(${a + 8} 446) scale(0.62)`}>
        <Wasserhahn />
      </g>
      <path d={`M${a + 8} 450 L${a + 8} 470`} stroke={F.petrolHell} strokeWidth="10" strokeLinecap="round" />
      <g transform={`translate(${a + 2} 504) scale(0.66)`}>
        <Hand />
      </g>
      {/* Handtuch */}
      <g transform={`translate(${b + 6} 484) scale(0.74)`}>
        <Handtuch />
      </g>
      {/* Arm mit Pflaster */}
      <path d={`M${c - 74} 484 L${c + 74} 484`} stroke={F.linie} strokeWidth="58" strokeLinecap="round" />
      <path d={`M${c - 74} 484 L${c + 74} 484`} stroke={F.creme} strokeWidth="50" strokeLinecap="round" />
      <rect x={c - 34} y="466" width="68" height="36" rx="10" fill={F.kupferHell} stroke={F.linie} strokeWidth="3" />
      <rect x={c - 12} y="470" width="24" height="28" rx="4" fill={F.creme} />

      <Etikett x={a} y={580} anker="middle">
        Hände
      </Etikett>
      <Unterzeile x={a} y={606} anker="middle">
        gründlich waschen
      </Unterzeile>
      <Etikett x={b} y={580} anker="middle">
        Handtuch
      </Etikett>
      <Unterzeile x={b} y={606} anker="middle">
        nur das eigene
      </Unterzeile>
      <Etikett x={c} y={580} anker="middle">
        Wunden
      </Etikett>
      <Unterzeile x={c} y={606} anker="middle">
        sauber abdecken
      </Unterzeile>

      <rect x="60" y="632" width="600" height="60" rx="20" fill={F.petrolDunkel} stroke={F.kupfer} strokeWidth="3" />
      <Etikett x={360} y={671} anker="middle" farbe={F.kupferHell}>
        In Praxis und Klinik Bescheid sagen
      </Etikett>
    </Zeichnung>
  );
}
