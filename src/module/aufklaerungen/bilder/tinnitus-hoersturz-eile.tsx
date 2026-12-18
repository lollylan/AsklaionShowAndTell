import type { ReactNode } from 'react';
import { Etikett, F, Folge, KONTUR, Unterzeile, Zeichnung } from './bausteine';

/** Kleines Ohr im Profil, um (0, 0). */
function Ohr() {
  return (
    <g>
      <path
        d="M8 -50 C-26 -62 -54 -34 -50 0 C-48 20 -36 30 -34 46 C-30 60 -14 64 -6 52 C2 42 -8 34 0 22 C12 6 34 -4 34 -22 C34 -38 24 -46 8 -50 Z"
        {...KONTUR}
        fill={F.creme}
      />
      <path d="M-4 -30 C-24 -30 -30 -6 -16 8" fill="none" stroke={F.leise} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Zeile({ y, ab, warnung = false, children }: { y: number; ab: number; warnung?: boolean; children: ReactNode }) {
  return (
    <Folge ab={ab}>
      <rect
        x="40"
        y={y}
        width="640"
        height="170"
        rx="22"
        fill={F.petrolDunkel}
        stroke={warnung ? F.kupfer : F.leise}
        strokeWidth={warnung ? 4 : 2}
      />
      {children}
    </Folge>
  );
}

/** Drei Stufen der Dringlichkeit: nur Ohrgeräusch, plötzlich schlechter hören, dazu Lähmung oder Sprachstörung. */
export default function TinnitusHoersturzEile() {
  return (
    <Zeichnung titel="Drei Zeilen von oben nach unten: nur ein Ohrgeräusch, einige Tage beobachten; plötzlich schlechter hören, in den nächsten Tagen zum HNO-Arzt; kommen Lähmung oder Sprachstörung dazu, sofort 112">
      <Zeile y={60} ab={0.4}>
        <g transform="translate(110 145)">
          <Ohr />
          <path d="M50 -20 Q60 0 50 20 M66 -32 Q80 0 66 32" fill="none" stroke={F.kupferHell} strokeWidth="5" strokeLinecap="round" />
        </g>
        <Etikett x={210} y={134}>
          Nur Ohrgeräusch
        </Etikett>
        <Unterzeile x={210} y={174}>
          einige Tage beobachten
        </Unterzeile>
      </Zeile>

      <Zeile y={270} ab={1.2}>
        <g transform="translate(110 355)">
          <Ohr />
          <g fill={F.kupferHell} stroke={F.linie} strokeWidth="3">
            <circle cx="0" cy="4" r="14" />
            <circle cx="16" cy="-8" r="15" />
            <circle cx="18" cy="12" r="12" />
          </g>
        </g>
        <Etikett x={210} y={344}>
          Plötzlich schlechter hören
        </Etikett>
        <Unterzeile x={210} y={384}>
          in den nächsten Tagen zum HNO-Arzt
        </Unterzeile>
      </Zeile>

      <Zeile y={480} ab={2.0} warnung>
        <g transform="translate(110 565)">
          <path d="M0 -54 L56 44 L-56 44 Z" {...KONTUR} fill={F.kupfer} />
          <path d="M0 -20 L0 14" stroke={F.linie} strokeWidth="8" strokeLinecap="round" />
          <circle cx="0" cy="30" r="5" fill={F.linie} />
        </g>
        <Etikett x={210} y={554} farbe={F.kupferHell}>
          Dazu Lähmung, Sprachstörung
        </Etikett>
        <Unterzeile x={210} y={594} farbe={F.kupferHell}>
          sofort 112 rufen
        </Unterzeile>
      </Zeile>
    </Zeichnung>
  );
}
