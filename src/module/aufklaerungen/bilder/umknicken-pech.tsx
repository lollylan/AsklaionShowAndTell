import { F, KONTUR, Zeichnung } from './bausteine';
import { Kachel } from './kacheln-teile';

/** Erste Hilfe nach dem Umknicken: Pause, Eis, Compression, Hochlagern. */
export default function UmknickenPech() {
  return (
    <Zeichnung titel="Vier Kacheln für die erste Hilfe: Pause, den Sport sofort beenden; Eis, etwa fünfzehn Minuten und nie direkt auf die Haut; Compression mit einem elastischen Verband; Hochlagern über Hüfthöhe">
      <Kachel spalte={0} zeile={0} ab={0.6} etikett="Pause" unterzeile="Sport sofort beenden">
        <circle cx="0" cy="0" r="58" fill={F.petrol} stroke={F.linie} strokeWidth="4" />
        <rect x="-26" y="-30" width="18" height="60" rx="5" fill={F.creme} />
        <rect x="8" y="-30" width="18" height="60" rx="5" fill={F.creme} />
      </Kachel>
      <Kachel spalte={1} zeile={0} ab={1.4} etikett="Eis" unterzeile="im Tuch, nie direkt">
        <g stroke={F.creme} strokeWidth="7" strokeLinecap="round">
          {[0, 60, 120].map((w) => (
            <g key={w} transform={`rotate(${w})`}>
              <line x1="0" y1="-58" x2="0" y2="58" />
              <path d="M-14 -44 L0 -30 L14 -44 M-14 44 L0 30 L14 44" fill="none" />
            </g>
          ))}
        </g>
      </Kachel>
      <Kachel spalte={0} zeile={1} ab={2.2} etikett="Compression" unterzeile="elastischer Verband">
        <ellipse cx="-22" cy="0" rx="40" ry="50" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
        <ellipse cx="-22" cy="0" rx="14" ry="18" fill={F.petrolDunkel} stroke={F.linie} strokeWidth="3" />
        <path d="M-22 50 L70 50 L70 20" {...KONTUR} stroke={F.petrolHell} strokeWidth="14" />
      </Kachel>
      <Kachel spalte={1} zeile={1} ab={3} etikett="Hochlagern" unterzeile="über Hüfthöhe">
        <rect x="-90" y="30" width="120" height="34" rx="14" fill={F.petrol} stroke={F.linie} strokeWidth="3" />
        <path d="M-120 64 L-30 64" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
        <path d="M-100 58 L40 4 L70 -8" fill="none" stroke={F.petrolHell} strokeWidth="26" strokeLinecap="round" />
        <path d="M66 -10 L80 -50" fill="none" stroke={F.petrolHell} strokeWidth="22" strokeLinecap="round" />
      </Kachel>
    </Zeichnung>
  );
}
