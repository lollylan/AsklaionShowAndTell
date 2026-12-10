import type { ReactNode } from 'react';
import { Etikett, F, Folge, Unterzeile } from './bausteine';

// Vier Kacheln im Raster 2 × 2 (wie adhs-selbst), gemeinsam für Autismus und Balanitis.
// Kein default-Export: Diese Datei ist keine eigene Zeichnung.

const B = 310;
const H = 290;
const SPALTEN = [40, 370];
const ZEILEN = [50, 380];

/**
 * Eine Kachel. Das Zeichen (`children`) wird um (0, 0) gezeichnet und sitzt oben in der Kachel;
 * es sollte etwa ±80 in der Breite und −80 bis +70 in der Höhe bleiben. `warnung` hebt die
 * Kachel mit Kupferrand und -schrift hervor.
 */
export function Kachel({
  spalte,
  zeile,
  ab,
  warnung = false,
  etikett,
  unterzeile,
  children,
}: {
  spalte: 0 | 1;
  zeile: 0 | 1;
  ab: number;
  warnung?: boolean;
  etikett: string;
  unterzeile: string;
  children: ReactNode;
}) {
  const x = SPALTEN[spalte];
  const y = ZEILEN[zeile];
  const mx = x + B / 2;
  return (
    <Folge ab={ab}>
      <rect
        x={x}
        y={y}
        width={B}
        height={H}
        rx="22"
        fill={F.petrolDunkel}
        stroke={warnung ? F.kupfer : F.leise}
        strokeWidth={warnung ? 4 : 2}
      />
      <g transform={`translate(${mx} ${y + 105})`}>{children}</g>
      <Etikett x={mx} y={y + 220} anker="middle" farbe={warnung ? F.kupferHell : F.linie}>
        {etikett}
      </Etikett>
      <Unterzeile x={mx} y={y + 254} anker="middle">
        {unterzeile}
      </Unterzeile>
    </Folge>
  );
}

/** Durchgestrichener Kreis in Kupfer: „nicht“. */
export function Verboten({ r = 66 }: { r?: number }) {
  const d = r * 0.71;
  return (
    <g>
      <circle cx="0" cy="0" r={r} fill="none" stroke={F.kupfer} strokeWidth="7" />
      <line x1={-d} y1={d} x2={d} y2={-d} stroke={F.kupfer} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

/** Seifenstück mit Bläschen, um (0, 0). */
export function Seife() {
  return (
    <g>
      <rect x="-52" y="-10" width="104" height="56" rx="20" fill={F.petrolHell} stroke={F.linie} strokeWidth="4" />
      <path d="M-34 6 Q0 -2 34 6" fill="none" stroke={F.linie} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <circle cx="-28" cy="-30" r="12" fill="none" stroke={F.linie} strokeWidth="3" />
      <circle cx="4" cy="-44" r="16" fill="none" stroke={F.linie} strokeWidth="3" />
      <circle cx="34" cy="-26" r="9" fill="none" stroke={F.linie} strokeWidth="3" />
    </g>
  );
}
