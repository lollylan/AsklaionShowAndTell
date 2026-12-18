import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';
import { Station, WEG_KX, WEG_TX, WegPfeil } from './seele-weitere-teile';

const ZEILEN = [140, 360, 590];

/**
 * Behandlung der PTBS: erst Stabilisierung, dann – hervorgehoben – die traumafokussierte
 * Psychotherapie; Medikamente nur ergänzend.
 */
export default function PtbsBehandlung() {
  return (
    <Zeichnung titel="Zwei Stationen von oben nach unten: zuerst die Stabilisierung mit Sicherheit, Schlaf und Übungen; dann, hervorgehoben, die Traumatherapie, in der das Erlebte verarbeitet wird, zum Beispiel mit EMDR. Darunter, abgesetzt: Medikamente nur ergänzend">
      {/* Stabilisierung: Anker */}
      <Folge ab={0.6}>
        <Station y={ZEILEN[0]}>
          <circle cx="0" cy="-26" r="9" fill="none" stroke={F.linie} strokeWidth="5" />
          <path d="M0 -17 L0 34 M-16 -6 L16 -6" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
          <path d="M-32 8 Q-30 34 0 36 Q30 34 32 8" fill="none" stroke={F.linie} strokeWidth="5" strokeLinecap="round" />
        </Station>
        <Etikett x={WEG_TX} y={ZEILEN[0] - 8}>
          Stabilisierung
        </Etikett>
        <Unterzeile x={WEG_TX} y={ZEILEN[0] + 26}>
          Sicherheit, Schlaf, Übungen
        </Unterzeile>
      </Folge>

      <Folge ab={1.3}>
        <WegPfeil von={ZEILEN[0]} bis={ZEILEN[1]} />
      </Folge>

      {/* Traumatherapie: Sprechblasen, eine wird leichter */}
      <Folge ab={1.8}>
        <Station y={ZEILEN[1]} wichtig>
          <path d="M-42 -32 L2 -32 Q8 -32 8 -26 L8 -4 Q8 2 2 2 L-24 2 L-34 12 L-32 2 L-42 2 Q-48 2 -48 -4 L-48 -26 Q-48 -32 -42 -32 Z" {...KONTUR} strokeWidth="3" fill={F.kupfer} />
          <path d="M-2 0 L40 0 Q46 0 46 6 L46 26 Q46 32 40 32 L34 32 L36 42 L24 32 L-2 32 Q-8 32 -8 26 L-8 6 Q-8 0 -2 0 Z" {...KONTUR} strokeWidth="3" fill={F.petrolHell} />
        </Station>
        <Etikett x={WEG_TX} y={ZEILEN[1] - 8} farbe={F.kupferHell}>
          Traumatherapie
        </Etikett>
        <Unterzeile x={WEG_TX} y={ZEILEN[1] + 26}>
          Erlebtes verarbeiten
        </Unterzeile>
        <Unterzeile x={WEG_TX} y={ZEILEN[1] + 56}>
          zum Beispiel EMDR
        </Unterzeile>
      </Folge>

      {/* Medikamente: abgesetzt, gestrichelt verbunden */}
      <Folge ab={2.8}>
        <line x1={WEG_KX} y1={ZEILEN[1] + 80} x2={WEG_KX} y2={ZEILEN[2] - 80} stroke={F.leise} strokeWidth="3" strokeDasharray="6 10" strokeLinecap="round" />
        <g transform={`translate(${WEG_KX} ${ZEILEN[2]})`}>
          <circle r="64" fill={F.petrolDunkel} stroke={F.leise} strokeWidth="3" strokeDasharray="10 8" />
          <g transform="rotate(-35)">
            <rect x="-40" y="-18" width="80" height="36" rx="18" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
            <line x1="0" y1="-18" x2="0" y2="18" stroke={F.linie} strokeWidth="4" />
          </g>
        </g>
        <Etikett x={WEG_TX} y={ZEILEN[2] - 8}>
          Medikamente
        </Etikett>
        <Unterzeile x={WEG_TX} y={ZEILEN[2] + 26}>
          nur ergänzend
        </Unterzeile>
      </Folge>
    </Zeichnung>
  );
}
